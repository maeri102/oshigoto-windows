# 오시고토 Windows 앱 (.exe)

`https://oshigoto.p-e.kr`를 감싼 초경량 **Tauri v2** Windows 설치 파일 프로젝트예요.

## .exe 자동 빌드 방법 (내 PC에 프로그램 설치 필요 없음)
1. GitHub에서 **새 저장소**(예: `oshigoto-windows`)를 만들어요. (`maeri102/schedule`과 **분리**해서 만들어 주세요!)
2. 이 zip 안의 파일·폴더를 모두 새 저장소 루트에 올려요.
   - 특히 `.github/workflows/build-windows.yml`이 꼭 포함돼야 해요.
3. GitHub 저장소의 **Actions** 탭에서 빌드가 끝나면(약 5~8분), **Releases** 탭에 `오시고토 Windows v1.0.0`과 함께 `*-setup.exe` 설치 파일이 자동으로 올라가요!
4. 내려받은 `.exe`를 실행하면 설치 끝이에요.

> 참고: 코드 서명 인증서가 없는 개인 배포용 `.exe`라 처음 실행할 때 Windows SmartScreen 파란 경고 창이 뜰 수 있어요. **`추가 정보 → 실행`**을 누르면 정상 설치돼요.
