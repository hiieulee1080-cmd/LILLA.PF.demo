"use client";

import { useState } from "react";
import { useLocale } from "@/components/site-provider";
import { Eyebrow } from "@/components/ui";

const faqs = [
  { q: "CLOUDS IN HEAVEN hiện có bán nước hoa không?", a: "Chưa. Website hiện là bản xem trước riêng tư và nền tảng nghiên cứu trải nghiệm. Không có giỏ hàng, thanh toán hoặc đơn hàng ở giai đoạn này." },
  { q: "Ba mùi hương đã là sản phẩm cuối cùng chưa?", a: "Chưa. Cả ba đều là prototype đang được đánh giá. Tên gọi, mô tả và cấu trúc mùi có thể thay đổi trong quá trình phát triển." },
  { q: "Prototype nước hoa là gì?", a: "Prototype là mẫu thử ở giai đoạn phát triển, được dùng để quan sát và đánh giá một hướng sáng tạo trước khi quyết định hoàn thiện sản phẩm." },
  { q: "Tôi có thể tham gia thử mùi không?", a: "Bạn có thể gửi yêu cầu bày tỏ quan tâm qua trang Nghiên cứu. Việc đăng ký chưa đảm bảo có mẫu gửi đến; khả năng cung cấp mẫu và cách thức trải nghiệm sẽ được xác nhận riêng nếu được tổ chức." },
  { q: "Công thức có thể thay đổi không?", a: "Có. Công thức và cách diễn giải mùi có thể được tinh chỉnh dựa trên đánh giá kỹ thuật và phản hồi trải nghiệm." },
  { q: "Khi nào CLOUDS IN HEAVEN dự kiến ra mắt?", a: "Mốc thương mại hóa đang được định hướng vào năm 2030. Đây là kế hoạch hiện tại, không phải cam kết về ngày ra mắt." },
  { q: "Thông tin tôi gửi được sử dụng như thế nào?", a: "Thông tin được dùng để xử lý yêu cầu tham gia, tổ chức nghiên cứu và tổng hợp phản hồi phát triển mùi hương. Việc nhận cập nhật thương hiệu là lựa chọn riêng, không bắt buộc." },
  { q: "Tôi có thể nhận tin cập nhật trong tương lai không?", a: "Có. Bạn có thể đăng ký email cập nhật ở cuối trang. Việc nhận tin không đồng nghĩa với việc đăng ký tham gia nghiên cứu." },
];

export default function FAQPage() {
  const { locale } = useLocale(); const vi = locale === "vi";
  const [open, setOpen] = useState<number | null>(0);
  return <>
    <section className="page-hero page-hero-cream"><div className="container page-hero-inner"><Eyebrow>QUESTIONS / ANSWERS</Eyebrow><h1>{vi ? "Những điều bạn muốn biết." : "A few things to know."}</h1><p>{vi ? "Thông tin rõ ràng về trạng thái hiện tại của CLOUDS IN HEAVEN và cách tham gia nghiên cứu." : "Clear information about CLOUDS IN HEAVEN's current stage and how to take part in the study."}</p></div></section>
    <section className="container faq-layout section-pad"><div className="faq-aside"><Eyebrow>FREQUENTLY ASKED</Eyebrow><h2>{vi ? "Minh bạch ngay từ đầu." : "Clarity from the beginning."}</h2></div><div className="faq-list">{faqs.map((item, index) => <article key={item.q} className={`faq-item ${open === index ? "open" : ""}`}><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span className="faq-number">0{index + 1}</span><span>{vi ? item.q : ["Is CLOUDS IN HEAVEN currently selling perfumes?", "Are these final products?", "What is a fragrance prototype?", "Can I take part in fragrance testing?", "Can the formulas change?", "When is the planned launch?", "How will my information be used?", "Can I receive future updates?"][index]}</span><b>{open === index ? "−" : "+"}</b></button>{open === index ? <p>{vi ? item.a : ["Not yet. This website is currently a private preview and fragrance research platform. There is no cart, checkout or order function at this stage.", "No. All three are prototypes under evaluation. Names, descriptions and compositions may change during development.", "A prototype is a development sample used to explore and evaluate a creative direction before deciding whether to refine it into a final product.", "You may submit an expression of interest through the Research page. Registration does not guarantee a sample; availability and experience arrangements will be confirmed separately if organised.", "Yes. Formulas and fragrance descriptions may be refined based on technical evaluation and experience feedback.", "The current plan is a commercial launch in 2030. This is an intended milestone, not a guaranteed date.", "Information is used to process participation requests, organise research and analyse fragrance feedback. Brand updates are a separate, optional choice.", "Yes. You may subscribe to email updates in the footer. This is separate from research participation."][index]}</p> : null}</article>)}</div></section>
  </>;
}
