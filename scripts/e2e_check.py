#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""화면 실조작 검증 (Playwright) — 표본 → 점수 → 필터 → 규제 막대 → 표 → 내보내기 → 영문판 → 모바일.

정적 서버를 이 프로세스 안에서 띄우고 실제 브라우저로 눌러 확인한다. 실패하면 종료코드 1.

사용법: python3 scripts/e2e_check.py [--shots snapshots]
"""
from __future__ import annotations

import argparse
import functools
import http.server
import os
import pathlib
import re
import socketserver
import sys
import threading
import time

ROOT = pathlib.Path(__file__).resolve().parents[1]
for cand in (pathlib.Path("/workspace/pwlibs"), pathlib.Path.home() / "pwlibs"):
    if cand.exists():
        os.environ["LD_LIBRARY_PATH"] = str(cand) + ":" + os.environ.get("LD_LIBRARY_PATH", "")
sys.path.insert(0, str(ROOT / "scripts"))

import sandbox_browser as sb  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

HANGUL = re.compile(r"[\uac00-\ud7af]")


class Quiet(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.0"

    def log_message(self, *args):
        pass


def serve(directory: pathlib.Path, port: int = 0):
    handler = functools.partial(Quiet, directory=str(directory))
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", port), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--shots", default="")
    args = ap.parse_args()

    shots = pathlib.Path(args.shots) if args.shots else None
    if shots:
        shots.mkdir(parents=True, exist_ok=True)

    httpd = serve(ROOT)
    port = httpd.server_address[1]
    url = f"http://127.0.0.1:{port}/index.html"

    results: list[tuple[str, bool, str]] = []
    errors: list[str] = []
    err2: list[str] = []

    def check(name: str, ok: bool, detail: str = "") -> None:
        results.append((name, bool(ok), detail))
        print(("  ✓ " if ok else "  ✗ ") + name + (f" — {detail}" if detail else ""))

    def open_ctx(p, viewport, accept_downloads=False, mobile=False):
        """샌드박스에서 첫 new_page 가 간헐적으로 죽는다 — 통째로 다시 띄운다."""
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

    with sync_playwright() as p:
        browser, ctx, page = open_ctx(p, {"width": 1920, "height": 1080}, accept_downloads=True)
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))

        resp = None
        for _ in range(3):
            try:
                resp = page.goto(url, wait_until="load", timeout=30000)
                break
            except Exception:
                page.wait_for_timeout(500)
        page.wait_for_function("document.querySelector('#score').textContent.trim() !== '—'", timeout=25000)

        check("응답 200", resp is not None and resp.status == 200, str(resp.status if resp else "none"))
        check("h1 하나", page.locator("h1").count() == 1)
        check("표본 점수 60.2", page.inner_text("#score") == "60.2", page.inner_text("#score"))
        check("등급 D", page.inner_text("#grade") == "D", page.inner_text("#grade"))
        check("입력 상태", "규제안 16건" in page.inner_text("#input-status"), page.inner_text("#input-status"))
        check("발견 21가지", page.locator("#findings li").count() == 21, str(page.locator("#findings li").count()))
        check("높음 23행", page.inner_text("#c-high") == "23", page.inner_text("#c-high"))
        check("보통 48행", page.inner_text("#c-med") == "48", page.inner_text("#c-med"))
        check("낮음 9행", page.inner_text("#c-low") == "9", page.inner_text("#c-low"))
        check("여덟 신호 막대", page.locator("#axis-bars .axis").count() == 8, str(page.locator("#axis-bars .axis").count()))
        check("규제 막대 16", page.locator("#row-chart .srow").count() == 16, str(page.locator("#row-chart .srow").count()))
        check("규제 표 16행", page.locator("#ident-table tbody tr").count() == 16, str(page.locator("#ident-table tbody tr").count()))
        check("규제안 16", page.inner_text("#k-rows") == "16", page.inner_text("#k-rows"))
        check("부처 15", page.inner_text("#k-rooms") == "15", page.inner_text("#k-rooms"))
        check("분석서 미작성 5", page.inner_text("#k-regulated") == "5", page.inner_text("#k-regulated"))
        check("중복 미검토 7", page.inner_text("#k-residue") == "7", page.inner_text("#k-residue"))
        check("보고서 5문장", page.locator("#report-body li").count() == 5, str(page.locator("#report-body li").count()))
        check("할 일 카드 3장", page.locator("#fix-cards .fixcard").count() == 3, str(page.locator("#fix-cards .fixcard").count()))
        check("분석서 지적", "규제영향분석서가 없는" in page.inner_text("#findings"), page.inner_text("#findings")[:60])
        check("공고 부족 지적", "공고 기간이 20일 미만" in page.inner_text("#findings"))
        check("판정 표시", "편익 없음" in page.inner_text("#ident-table"), page.inner_text("#ident-table")[:80])

        if shots:
            page.screenshot(path=str(shots / "regcheck-01-bad-1920.png"), full_page=True)

        page.click('.seg[data-sev="high"]')
        check("높음 필터 8가지", page.locator("#findings li").count() == 8, str(page.locator("#findings li").count()))
        page.click('.seg[data-sev="med"]')
        check("보통 필터 12가지", page.locator("#findings li").count() == 12, str(page.locator("#findings li").count()))
        page.click('.seg[data-sev="all"]')
        check("전체 복귀 21가지", page.locator("#findings li").count() == 21, str(page.locator("#findings li").count()))

        page.click('.seg2[data-code="basis"]')
        page.wait_for_timeout(200)
        check("근거·대상 필터 5행", page.locator("#ident-table tbody tr").count() == 5, str(page.locator("#ident-table tbody tr").count()))
        page.click('.seg2[data-code="cost"]')
        page.wait_for_timeout(200)
        check("비용·편익 필터 8행", page.locator("#ident-table tbody tr").count() == 8, str(page.locator("#ident-table tbody tr").count()))
        page.click('.seg2[data-code="consult"]')
        page.wait_for_timeout(200)
        check("수렴·일몰 필터 9행", page.locator("#ident-table tbody tr").count() == 9, str(page.locator("#ident-table tbody tr").count()))
        page.click('.seg2[data-code="all"]')
        page.wait_for_timeout(200)
        check("전체 복귀 16행", page.locator("#ident-table tbody tr").count() == 16, str(page.locator("#ident-table tbody tr").count()))

        with page.expect_download(timeout=20000) as dl:
            page.click("#export-json")
        check("JSON 내려받기", dl.value.suggested_filename.endswith(".json"), dl.value.suggested_filename)
        with page.expect_download(timeout=20000) as dl2:
            page.click("#export-csv")
        check("CSV 내려받기", dl2.value.suggested_filename.endswith(".csv"), dl2.value.suggested_filename)
        with page.expect_download(timeout=20000) as dl3:
            page.click("#export-txt")
        check("TXT 내려받기", dl3.value.suggested_filename.endswith(".txt"), dl3.value.suggested_filename)

        page.click("#sample-clean")
        page.wait_for_function("document.querySelector('#score').textContent.trim() === '100.0'", timeout=20000)
        page.wait_for_selector("#findings .finding--empty", timeout=10000)
        check("심사 요건을 갖춘 표본 100.0", page.inner_text("#score") == "100.0", page.inner_text("#score"))
        check("A+ 등급", page.inner_text("#grade") == "A+", page.inner_text("#grade"))
        check("지적 0건", page.locator("#findings .finding--empty").count() == 1)
        check("부처 11", page.inner_text("#k-rooms") == "11", page.inner_text("#k-rooms"))
        check("갖춘 표본 게이트", "심사에 올릴 수 있는" in page.inner_text("#gate"), page.inner_text("#gate"))

        page2 = ctx.new_page()
        page2.on("console", lambda m: err2.append(m.text) if m.type == "error" else None)
        page2.on("pageerror", lambda e: err2.append(str(e)))
        page2.goto(url + "?lang=en", wait_until="load")
        page2.wait_for_function("document.querySelector('#score').textContent.trim() !== '—'", timeout=25000)
        body = page2.inner_text("body")
        ratio = len(HANGUL.findall(body)) / max(1, len(re.findall(r"[A-Za-z\uac00-\ud7af]", body)))
        check("영문판 한글 0.001 미만", ratio < 0.001, f"{ratio:.4f}")
        check("영문 표본 점수 60.2", page2.inner_text("#score") == "60.2", page2.inner_text("#score"))
        check("영문판 lang=en", page2.evaluate("document.documentElement.lang") == "en")
        check("영문판 낱말", "rules" in page2.inner_text("#input-status"), page2.inner_text("#input-status"))
        check("영문판 보고서", "The verdict is" in page2.inner_text("#report-body"), page2.inner_text("#report-body")[:60])
        check("영문 축 이름", "Legal basis" in page2.inner_text("#axis-bars"), page2.inner_text("#axis-bars")[:60])
        check("영문판 콘솔 0", len(err2) == 0, "; ".join(err2[:2]))
        if shots:
            page2.screenshot(path=str(shots / "regcheck-01-bad-en-1920.png"), full_page=True)

        _mb, m, mp = open_ctx(p, {"width": 390, "height": 844}, mobile=True)
        mp.goto(url, wait_until="load")
        mp.wait_for_timeout(1500)
        over = mp.evaluate("() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
        check("390px 넘침 0", over <= 0, f"{over}px")
        if shots:
            mp.screenshot(path=str(shots / "regcheck-01-bad-390.png"), full_page=True)
        browser.close()

    check("콘솔 오류 0", len([e for e in errors if "favicon" not in e.lower()]) == 0, "; ".join(errors[:3]))
    ok = sum(1 for _, passed, _ in results if passed)
    print(f"\n{ok}/{len(results)} 통과")
    httpd.shutdown()
    return 0 if ok == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
