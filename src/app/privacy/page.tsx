import type { Metadata } from "next";
import PolicyPage, { orTbd } from "@/components/PolicyPage";
import { ADS_ENABLED } from "@/lib/ads";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "개인정보 처리방침" };

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="개인정보 처리방침"
      current="/privacy"
      intro={<p>{orTbd(SITE.operator)}(이하 &quot;운영자&quot;)는 이용자의 개인정보를 소중히 여기며 「개인정보 보호법」을 지킵니다. 현재 {SITE.name}는 회원가입 없이 이용하는 서비스로, 이용자를 식별하는 정보를 직접 수집하지 않습니다.</p>}
      sections={[
        {
          title: "수집하는 개인정보",
          body: (
            <>
              <p>운영자는 회원가입, 로그인, 입력 양식을 통해 개인정보를 수집하지 않습니다.</p>
              <p>서비스 운영 과정에서 접속 IP 주소, 브라우저 종류, 접속 일시 등의 기록이 서버(호스팅) 로그에 자동으로 남을 수 있으며, 이는 보안과 장애 대응 목적으로만 쓰입니다.</p>
            </>
          ),
        },
        {
          title: "위치 정보",
          body: (
            <>
              <p>&quot;내 주변 축제&quot;와 지도의 &quot;내 위치&quot; 기능은 이용자가 버튼을 누르고 브라우저에서 위치 권한을 허용한 경우에만 동작합니다.</p>
              <p>위치는 이용자의 기기 안에서 가까운 지역을 고르거나 지도를 이동하는 데만 쓰이며, 운영자의 서버로 보내거나 저장하지 않습니다. 권한은 브라우저 설정에서 언제든 거둘 수 있습니다.</p>
            </>
          ),
        },
        {
          title: "쿠키",
          body: ADS_ENABLED ? (
            <>
              <p>운영자가 직접 쿠키를 만들어 이용자를 추적하지는 않습니다. 다만 사이트에 광고를 싣기 위해 Google 애드센스를 사용하며, Google 등 광고 사업자는 쿠키를 이용해 이용자가 이 사이트와 다른 사이트를 방문한 기록을 바탕으로 광고를 보여줄 수 있습니다.</p>
              <ul>
                <li>Google의 광고 쿠키 사용 방식: <a href="https://policies.google.com/technologies/ads?hl=ko" target="_blank" rel="noopener noreferrer">Google 광고 정책</a></li>
                <li>맞춤 광고를 원하지 않으면 <a href="https://adssettings.google.com/?hl=ko" target="_blank" rel="noopener noreferrer">Google 광고 설정</a>에서 끌 수 있습니다.</li>
                <li>브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우에도 사이트 이용에는 지장이 없습니다.</li>
              </ul>
              <p>아래 외부 지도 서비스도 자체 정책에 따라 쿠키를 쓸 수 있습니다.</p>
            </>
          ) : (
            <p>운영자는 이용자를 추적하거나 광고에 쓰는 쿠키를 사용하지 않습니다. 다만 아래 외부 지도 서비스가 자체 정책에 따라 쿠키를 쓸 수 있습니다.</p>
          ),
        },
        {
          title: "외부 서비스",
          body: (
            <>
              <p>지도{ADS_ENABLED && "와 광고"}를 보여주기 위해 다음 외부 서비스를 이용합니다. 이 서비스들을 불러올 때 이용자의 IP 주소 등 접속 정보가 해당 서비스에 전달될 수 있습니다.</p>
              <ul>
                {ADS_ENABLED && <li>Google 애드센스 (Google LLC) — 광고 게재</li>}
                <li>카카오맵 (주식회사 카카오)</li>
                <li>OpenStreetMap 지도 타일 (OpenStreetMap Foundation) — 카카오맵을 쓸 수 없을 때</li>
              </ul>
              <p>축제·여행 정보는 서버에서 한국관광공사 TourAPI를 호출해 받아 오며, 이 과정에서 이용자 정보는 전달되지 않습니다.</p>
            </>
          ),
        },
        {
          title: "메일 문의",
          body: <p>문의하기에서 메일을 보내면 이용자의 이메일 주소와 문의 내용이 운영자에게 전달됩니다. 이는 답변에만 쓰이며, 처리가 끝나고 1년이 지나면 지체 없이 삭제합니다.</p>,
        },
        {
          title: "이용자의 권리",
          body: <p>이용자는 운영자가 보유한 자신의 개인정보(문의 메일 등)에 대해 열람, 정정, 삭제, 처리 정지를 요구할 수 있으며, 아래 연락처로 요청하면 지체 없이 조치합니다.</p>,
        },
        {
          title: "개인정보 보호책임자",
          body: (
            <ul>
              <li>보호책임자: {orTbd(SITE.privacyOfficer)}</li>
              <li>연락처: {orTbd(SITE.contactEmail)}</li>
            </ul>
          ),
        },
        { title: "방침의 변경", body: <p>이 방침이 바뀌면 시행일 7일 전부터 공지사항으로 알립니다. 회원 기능 등 개인정보를 새로 수집하는 기능이 생기면 수집 항목과 목적을 이 방침에 추가한 뒤 시행합니다.</p> },
      ]}
    />
  );
}
