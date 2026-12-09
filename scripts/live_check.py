#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""라이브 실조작 검증 — https://changgi.github.io/regcheck/ 에서 직접 눌러 확인한다.

사용법: python3 scripts/live_check.py [URL] [--shots 폴더]
"""
from __future__ import annotations

import os
import pathlib
import re
import sys
import time

for cand in (pathlib.Path("/workspace/pwlibs"), pathlib.Path.home() / "pwlibs"):
    if cand.exists():
        os.environ["LD_LIBRARY_PATH"] = str(cand) + ":" + os.environ.get("LD_LIBRARY_PATH", "")
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import sandbox_browser as sb  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

HANGUL = re.compile(r"[\uac00-\ud7af]")


def open_ctx(p, viewport, accept_downloads=False, mobile=False):
    last = None
    for i in range(5):
        try:
            b = sb.launch(p, attempts=3)
            kwargs = {"viewport": viewport}
            if accept_downloads:
                kwargs["accept_downloads"] = True
            if mobile:
                kwargs.update({"is_mobile": True, "has_touch": True})
            c = b.new_context(**kwargs)
            pg = c.new_page()
            pg.goto("about:blank")
            return b, c, pg
        except Exception as exc:  # noqa: BLE001
            last = exc
            time.sleep(1.5 * (i + 1))
    raise RuntimeError(f"browser open failed: {last}")


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    url = (args[0] if args else "https://changgi.github.io/regcheck/").rstrip("/") + "/"
    shots = None
    if "--shots" in sys.argv:
        i = sys.argv.index("--shots")
        shots = pathlib.Path(sys.argv[i + 1]) if i + 1 < len(sys.argv) else None
        if shots:
            shots.mkdir(parents=True, exist_ok=True)

    results: list[tuple[str, bool, str]] = []
    errors: list[str] = []

    def check(name, ok, detail=""):
        results.append((name, bool(ok), detail))
        print(("  ✓ " if ok else "  ✗ ") + name + (f" — {detail}" if detail else ""))

    with sync_playwright() as p:
        b, ctx, page = open_ctx(p, {"width": 1920, "height": 1080}, accept_downloads=True)
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        resp = page.goto(url, wait_until="load")
        page.wait_for_function("document.querySelector('#score').textContent.trim() !== '—'", timeout=30000)

        check("HTTP 200", resp is not None and resp.status == 200, str(resp.status if resp else "none"))
        check("h1 하나", page.locator("h1").count() == 1)
        check("표본 점수 60.2", page.inner_text("#score") == "60.2", page.inner_text("#score"))
        check("등급 D", page.inner_text("#grade") == "D", page.inner_text("#grade"))
        check("입력 상태", "규제안 16건" in page.inner_text("#input-status"), page.inner_text("#input-status"))
        check("발견 21가지", page.locator("#findings li").count() == 21, str(page.locator("#findings li").count()))
        check("여덟 신호 막대", page.locator("#axis-bars .axis").count() == 8)
        check("규제 막대 16", page.locator("#row-chart .srow").count() == 16)
        check("규제 표 16행", page.locator("#ident-table tbody tr").count() == 16)
        check("부처 15", page.inner_text("#k-rooms") == "15", page.inner_text("#k-rooms"))
        check("분석서 미작성 5", page.inner_text("#k-regulated") == "5", page.inner_text("#k-regulated"))
        check("중복 미검토 7", page.inner_text("#k-residue") == "7", page.inner_text("#k-residue"))
        page.click('.seg[data-sev="high"]')
        check("높음 필터 8가지", page.locator("#findings li").count() == 8, str(page.locator("#findings li").count()))
        page.click('.seg[data-sev="all"]')
        page.click('.seg2[data-code="cost"]')
        page.wait_for_timeout(200)
        check("비용·편익 필터 8행", page.locator("#ident-table tbody tr").count() == 8, str(page.locator("#ident-table tbody tr").count()))
        page.click('.seg2[data-code="all"]')
        page.wait_for_timeout(200)
        with page.expect_download(timeout=20000) as dl:
            page.click("#export-csv")
        check("CSV 내려받기", dl.value.suggested_filename == "regcheck-agenda.csv", dl.value.suggested_filename)
        with page.expect_download(timeout=20000) as dl2:
            page.click("#export-json")
        check("JSON 내려받기", dl2.value.suggested_filename == "regcheck-report.json", dl2.value.suggested_filename)
        if shots:
            page.screenshot(path=str(shots / "regcheck-home-1920.png"), full_page=False)
            page.locator("#scorecard").scroll_into_view_if_needed()
            page.wait_for_timeout(400)
            page.screenshot(path=str(shots / "regcheck-scorecard-1920.png"), full_page=False)

        page.click("#sample-clean")
        page.wait_for_function("document.querySelector('#score').textContent.trim() === '100.0'", timeout=20000)
        page.wait_for_selector("#findings .finding--empty", timeout=10000)
        check("심사 요건을 갖춘 표본 100.0", page.inner_text("#score") == "100.0", page.inner_text("#score"))
        check("A+ 등급", page.inner_text("#grade") == "A+")
        check("지적 0건", page.locator("#findings .finding--empty").count() == 1)

        err2: list[str] = []
        page2 = ctx.new_page()
        page2.on("console", lambda m: err2.append(m.text) if m.type == "error" else None)
        page2.on("pageerror", lambda e: err2.append(str(e)))
        page2.goto(url + "?lang=en", wait_until="load")
        page2.wait_for_function("document.querySelector('#score').textContent.trim() !== '—'", timeout=30000)
        body = page2.inner_text("body")
        ratio = len(HANGUL.findall(body)) / max(1, len(re.findall(r"[A-Za-z\uac00-\ud7af]", body)))
        check("영문판 한글 0.001 미만", ratio < 0.001, f"{ratio:.4f}")
        check("영문 표본 점수 60.2", page2.inner_text("#score") == "60.2", page2.inner_text("#score"))
        check("영문판 lang=en", page2.evaluate("document.documentElement.lang") == "en")
        check("영문판 콘솔 0", len(err2) == 0, "; ".join(err2[:2]))
        if shots:
            page2.screenshot(path=str(shots / "regcheck-home-en-1920.png"), full_page=False)

        _mb, m, mp = open_ctx(p, {"width": 390, "height": 844}, mobile=True)
        mp.goto(url, wait_until="load")
        mp.wait_for_timeout(1500)
        over = mp.evaluate("() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
        check("390px 넘침 0", over <= 0, f"{over}px")

    check("콘솔 오류 0", len([e for e in errors if "favicon" not in e.lower()]) == 0, "; ".join(errors[:3]))
    ok = sum(1 for _, passed, _ in results if passed)
    print(f"\n{ok}/{len(results)} 통과")
    return 0 if ok == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
