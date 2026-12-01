import { useState } from "react";
import { Copy, PhoneCall } from "lucide-react";
import { CONSULT_PHONE_HREF, CONSULT_PHONE_LABEL, isMobileCallDevice } from "../../utils/phoneConsult";

export function PhoneConsult() {
  const [mobile] = useState(isMobileCallDevice);
  const [copyMessage, setCopyMessage] = useState("");

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(CONSULT_PHONE_LABEL);
      setCopyMessage("전화번호를 복사했습니다.");
    } catch {
      setCopyMessage("복사하지 못했습니다. 전화번호를 선택해 복사해주세요.");
    }
  }

  return (
    <div className="phone-consult" id="phone-consult" tabIndex={-1} role="region" aria-labelledby="phone-consult-title">
      <p className="eyebrow" id="phone-consult-title">전화 상담 · 도입 문의</p>
      <div className="phone-consult-actions">
        {mobile ? (
          <a className="phone-consult-number" href={CONSULT_PHONE_HREF}>
            <PhoneCall size={24} aria-hidden="true" /> {CONSULT_PHONE_LABEL}
          </a>
        ) : (
          <>
            <span className="phone-consult-number">{CONSULT_PHONE_LABEL}</span>
            <button className="phone-copy" type="button" onClick={copyPhone} aria-label="상담 전화번호 복사">
              <Copy size={16} aria-hidden="true" /> 복사
            </button>
          </>
        )}
      </div>
      <p className="phone-consult-description">창조트리 AI 문화센터 도입 상담</p>
      <p className="phone-copy-status" role="status">{copyMessage}</p>
    </div>
  );
}
