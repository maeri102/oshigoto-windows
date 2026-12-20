# 오시고토 Windows (`oshigoto-windows`)

`https://oshigoto.p-e.kr/?app=desktop`를 실행하는 Tauri v2 Windows 데스크톱 앱(`v1.0.3`)이에요.

## 주요 개선 (`v1.0.3`)
- **중복 실행 방지 (`tauri-plugin-single-instance`)**: 바로가기를 여러 번 눌러도 400MB급 WebView2가 두 개씩 뜨지 않고 기존 창이 앞으로 나와요.
- **부드러운 화면 + 메모리 절약**: GPU 가속과 SmartScreen 보호는 유지하고, 안 쓰는 기본 기능(`msWebOOUI`, `msPdfOOUI`, `Translate`)만 끄고 V8 힙 상한을 `384MB`로 넉넉하게 잡았어요.
- **경량 릴리스 빌드**: `opt-level = "s"`, `lto = "thin"`, `strip = true`, `panic = "abort"`.
- **버전·릴리스 자동화**: `v1.0.3` 같은 태그를 푸시하면 GitHub Releases에 `*-setup.exe`가 자동으로 올라가요. 일반 `main` 푸시는 Actions Artifacts에만 빌드 파일을 저장해요.

## 빌드 방법
1. 이 폴더의 모든 파일을 `oshigoto-windows` GitHub 저장소에 올리세요.
2. **일반 빌드 테스트**: `main` 푸시 또는 **Actions** 탭 → **Build Windows Installer** → **Run workflow**.
3. **릴리스 발행**: `v1.0.3` 태그를 생성해 푸시하면 **Releases** 탭에 `Oshigoto Windows v1.0.3`와 `*-setup.exe`가 자동으로 올라가요.
