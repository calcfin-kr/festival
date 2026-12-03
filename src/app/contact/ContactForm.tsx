"use client";

import { useState } from "react";

const TOPICS = ["축제·여행 정보 수정", "서비스 이용", "제휴·광고", "기타"];

/** 서버에 저장하지 않고, 입력한 내용으로 사용자의 메일 앱을 엽니다. */
export default function ContactForm({ email }: { email: string }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [body, setBody] = useState("");

  const href = `mailto:${email}?subject=${encodeURIComponent(`[축제로 문의] ${topic}`)}&body=${encodeURIComponent(body)}`;

  return (
    <form
      className="space-y-4 rounded-2xl border border-line p-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      <label className="block">
        <span className="text-sm font-semibold text-ink">문의 유형</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm outline-none focus:border-brand">
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-ink">내용</span>
        <textarea
          required
          rows={6}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="정보 수정 요청이라면 축제·장소 이름과 페이지 주소를 함께 적어 주세요."
          className="mt-1 w-full rounded-xl border border-line bg-surface p-3 text-sm outline-none focus:border-brand"
        />
      </label>
      <button type="submit" className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white hover:bg-brand-dark">메일 앱으로 보내기</button>
      <p className="text-xs leading-relaxed text-muted">
        버튼을 누르면 사용 중인 메일 앱이 열려요. 축제로는 입력한 내용을 따로 저장하지 않습니다. 메일 앱이 열리지 않으면 <a href={`mailto:${email}`} className="text-brand underline">{email}</a>로 직접 보내 주세요.
      </p>
    </form>
  );
}
