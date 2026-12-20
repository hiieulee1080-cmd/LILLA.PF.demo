"use client";

import Link from "next/link";
import Image from "next/image";
import { fragrances, brand } from "@/lib/content";
import { FragranceCard, Eyebrow, SectionHeading, PrototypeNotice, StatusPill } from "@/components/ui";
import { useLocale } from "@/components/site-provider";

export default function HomePage() {
  const { locale, t } = useLocale();
  const heroBody = locale === "en" ? brand.introduction.en : locale === "ko" ? brand.introduction.ko : brand.introduction.vi;
  const introTitle = locale === "en" ? "Some things return without being called." : locale === "ko" ? "부르지 않아도 돌아오는 것들이 있습니다." : "Có những điều trở về mà chẳng cần gọi tên.";
  const introBody = locale === "en" ? "A passing trace of fragrance can open a room in memory. We follow that quiet moment — studying materials, refining their meeting, and listening for what remains." : locale === "ko" ? "스쳐 지나간 향 하나가 기억 속의 방을 열어 줄 때가 있습니다. 우리는 그 고요한 순간을 따라 재료를 살피고, 서로의 조화를 다듬으며, 끝내 남는 감각에 귀를 기울입니다." : "Đôi khi, chỉ một làn hương thoảng qua cũng đủ mở lại một miền ký ức. Chúng tôi đi theo khoảnh khắc ấy — chậm rãi tìm hiểu từng chất liệu, đặt chúng cạnh nhau, rồi lắng nghe điều còn ở lại.";
  return (
    <>
      <section className="hero-section">
        <div className="hero-image" role="img" aria-label="A quiet editorial detail of a model's shoulder, neck and hands in soft natural light; her face remains outside the frame" />
        <div className="hero-vignette" />
        <div className="hero-content container">
          <Eyebrow light>INDEPENDENT FRAGRANCE PROJECT <span className="eyebrow-line" /> <span className="winter-wordmark">IN DEVELOPMENT · 2027</span></Eyebrow>
          <h1>{brand.name}</h1>
          <p className="hero-subtitle">{brand.tagline[locale]}</p>
          <p className="hero-description">{heroBody}</p>
          <div className="hero-actions"><Link href="/fragrances" className="button button-light">{t("discover")} <span>↗</span></Link><Link href="/research" className="hero-secondary">{t("join")} <span>↗</span></Link></div>
          <div className="hero-caption"><span>01 — 03</span><span>{locale === "vi" ? "ĐANG TRONG GIAI ĐOẠN PHÁT TRIỂN" : locale === "ko" ? "개발 진행 중" : "IN DEVELOPMENT"}</span></div>
        </div>
        <div className="hero-side-note">NATURE / MATERIAL / MEMORY / EMOTION</div>
      </section>

      <section className="home-intro container section-pad">
        <div className="intro-aside"><Eyebrow>01 / THE IDEA</Eyebrow><span className="intro-rule" /></div>
        <div className="intro-main"><h2>{introTitle}</h2><p>{introBody}</p><Link href="/about" className="text-link">{t("readStory")} <span>↗</span></Link></div>
        <div className="intro-stamp"><span>CH</span><small>IN DEVELOPMENT<br />2027</small></div>
      </section>

      <section className="editorial-memory-section section-pad">
        <div className="container editorial-memory-grid">
          <figure className="editorial-memory-image"><Image src="/images/editorial-first-study.png" alt="The first CLOUDS IN HEAVEN fragrance study: peach, white blossoms, a perfume bottle and a quiet moment of softness" width={1024} height={1536} sizes="(max-width: 760px) 100vw, 48vw" /><figcaption>AN EARLY STUDY IN TENDERNESS · 2027</figcaption></figure>
          <div className="editorial-memory-copy"><Eyebrow>02 / A FIRST IMPRESSION</Eyebrow><h2>{locale === "en" ? "Beauty, in its gentlest form." : locale === "ko" ? "가장 부드러운 모습의 아름다움." : "Vẻ đẹp của những điều dịu dàng."}</h2><p>{locale === "en" ? "Ripe peach, a breath of white blossoms and the softness of cream against warm skin. Not a declaration, but a quiet presence — the kind that stays after the moment has passed." : locale === "ko" ? "잘 익은 복숭아, 흰 꽃의 숨결, 따뜻한 피부 위에 머무는 크림처럼 부드러운 감촉. 크게 말하지 않아도 순간이 지나간 뒤 오래 남는 조용한 존재감입니다." : "Một chút ngọt thanh của đào chín, hơi thở của hoa trắng và cảm giác mềm mịn như lớp kem trên làn da ấm. Không cần rực rỡ để được nhớ đến; đôi khi, điều dịu dàng nhất lại ở lại lâu hơn."}</p><p className="editorial-memory-note">{locale === "vi" ? "Hình ảnh được giữ lại như trang đầu của cuốn sổ hương — nơi mọi điều còn đang được thử, được sửa và được nâng niu." : locale === "ko" ? "이 이미지는 향의 노트 첫 장처럼 보존됩니다. 아직 실험하고 고쳐 가며 정성껏 다듬는 모든 것들의 시작입니다." : "Kept as the opening page of a fragrance notebook — a reminder that every detail is still being tested, refined and held with care."}</p><span className="editorial-year">DEVELOPMENT JOURNAL · 2027</span></div>
        </div>
      </section>

      <section className="collection-section section-pad">
        <div className="container"><div className="collection-heading-row"><SectionHeading eyebrow={t("collectionEyebrow")} title={t("collectionTitle")} body={t("collectionBody")} /><Link href="/fragrances" className="button button-outline">{locale === "vi" ? "Xem các mùi hương" : locale === "ko" ? "향 살펴보기" : "Explore the fragrances"} <span>↗</span></Link></div>
          <div className="fragrance-grid">{fragrances.map((item, index) => <FragranceCard key={item.slug} item={item} index={index} />)}</div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="philosophy-photo" />
        <div className="philosophy-copy"><Eyebrow light>03 / OUR APPROACH</Eyebrow><h2>{locale === "en" ? "Nature gives the first note. Time teaches the rest." : locale === "ko" ? "자연이 첫 음을 건네고, 시간은 나머지를 가르칩니다." : "Thiên nhiên trao nốt hương đầu. Thời gian viết tiếp phần còn lại."}</h2><p>{locale === "en" ? "A flower, a wood, a remembered afternoon — each is only a beginning. We bring botanical impressions and contemporary fragrance materials into conversation, until every note knows where it belongs." : locale === "ko" ? "꽃 한 송이, 나무 한 조각, 기억 속의 오후. 모든 것은 시작일 뿐입니다. 식물의 인상과 현대 향료 소재가 서로 대화를 나누고, 각 음이 제자리를 찾을 때까지 천천히 다듬습니다." : "Một cánh hoa, một thớ gỗ, một buổi chiều còn vương trong trí nhớ — tất cả chỉ là khởi đầu. Cảm hứng từ thiên nhiên gặp gỡ những chất liệu hương đương đại, cho đến khi mỗi nốt hương tìm được chỗ đứng của mình."}</p><Link href="/about" className="text-link text-link-light">{t("learnMore")} <span>↗</span></Link></div>
      </section>

      <section className="study-teaser container section-pad">
        <div className="study-visual"><div className="study-visual-inner"><span>SCENT<br />IS<br />PERSONAL.</span><small>CLOUDS IN HEAVEN / RESEARCH NOTES Nº 01</small></div></div>
        <div className="study-content"><Eyebrow>{t("studyEyebrow")}</Eyebrow><h2>{t("studyTitle")}</h2><p>{t("studyBody")}</p><ul className="study-points"><li><span>01</span>{locale === "vi" ? "Chọn mùi hương muốn lắng nghe" : locale === "ko" ? "경험하고 싶은 향을 선택하세요" : "Choose a fragrance to experience"}</li><li><span>02</span>{locale === "vi" ? "Kể lại điều bạn thực sự cảm nhận" : locale === "ko" ? "실제로 느낀 점을 들려주세요" : "Share what you genuinely felt"}</li><li><span>03</span>{locale === "vi" ? "Góp một nét nhỏ vào hành trình hoàn thiện" : locale === "ko" ? "향의 여정을 다듬는 데 함께해 주세요" : "Leave a small mark on its evolution"}</li></ul><Link href="/research" className="button button-dark">{t("join")} <span>↗</span></Link><div className="study-status"><StatusPill>{t("prototype")}</StatusPill><span>IN DEVELOPMENT / 2027</span></div></div>
      </section>

      <section className="timeline-band"><div className="container timeline-content"><Eyebrow light>THE JOURNEY</Eyebrow><div className="timeline-items"><div className="timeline-item"><span>2027</span><strong>{locale === "vi" ? "Nghiên cứu & phát triển" : locale === "ko" ? "연구와 개발" : "Research & development"}</strong><small>{locale === "vi" ? "Thử nghiệm công thức, lắng nghe và hoàn thiện từng sắc thái." : locale === "ko" ? "조향을 시험하고, 경험에 귀 기울이며, 세부를 다듬습니다." : "Testing compositions, listening closely and refining each expression."}</small></div><div className="timeline-divider" /><div className="timeline-item"><span>2030</span><strong>{locale === "vi" ? "Dự kiến ra mắt thương mại" : locale === "ko" ? "출시 목표" : "Planned commercial launch"}</strong><small>{locale === "vi" ? "Một cột mốc dự kiến, được quyết định bởi sự sẵn sàng chứ không bởi vội vàng." : locale === "ko" ? "서두름이 아닌 준비가 결정할 예정된 이정표입니다." : "An intended milestone, guided by readiness rather than haste."}</small></div></div></div></section>
      <div className="container notice-wrap"><PrototypeNotice /></div>
    </>
  );
}
