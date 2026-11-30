import { TRAFFIC_LIGHT_PROMO_URL } from "./trafficLightPromo";

/** Top-of-site promo for 나두Ai's 신호등 for YouTube Chrome extension. Own product — no ad label. */
export function TrafficLightPromo() {
  return (
    <a
      className="traffic-light-promo"
      href={TRAFFIC_LIGHT_PROMO_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="traffic-light-promo-lights" aria-hidden="true">
        <span className="tl-light tl-red" />
        <span className="tl-light tl-yellow" />
        <span className="tl-light tl-green" />
      </span>
      <span className="traffic-light-promo-copy">
        <span className="traffic-light-promo-title">
          🚦 신호등 for YouTube — 볼 영상만 골라 주는 크롬 확장 (무료)
        </span>
        <span className="traffic-light-promo-sub">
          눌러 보기 전에 초록·노랑·빨강으로 볼지 말지 알려 줘요. 우와, 이런 게 필요했지.
        </span>
      </span>
      <span className="traffic-light-promo-cta">지금 보기</span>
    </a>
  );
}
