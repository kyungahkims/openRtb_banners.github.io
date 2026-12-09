// K Car 커스텀 프레임 생성기 — Mobon_KCar_Custom_Frame_Samples_v2_261207.html 시안 → 16 사이즈 ui / dev (2026-12-07)
// 실행 : node kcar/_gen_kcar.js   → kcar/ui/openRtb_kcar_{w}x{h}[_a-d]_ui.html · kcar/dev/openRtb_kcar_{w}x{h}[_a-d].html
// 고칠 때는 이 파일을 고치고 재실행 (생성 HTML 을 직접 고치면 재생성 시 덮어씀)
// 클래스명 · 치환 태그({{img1}} {{purl1}} {{box1}} …) 는 whiteRed / blackGold 와 동일 규칙
const fs = require('fs');
const path = require('path');
const OUT_UI = path.join(__dirname, 'ui');
const OUT_DEV = path.join(__dirname, 'dev');
for (const d of [OUT_UI, OUT_DEV]) if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });

// ───────── 색 ─────────
// 로고 : PNG 파일을 <img> 로 (ui · dev 공통, {{logo}} 안 씀 — 광고주 고정 프레임, 12-07 "코드 말고 파일로")
// 어두운 · 빨간 판(970 a·c, 728_b, 468_b)은 흰색 → LIST 의 whiteLogo
// 경로는 ui/·dev/ 폴더 기준 상위(../). dev 배포 땐 업로드한 svg 주소로 LOGO_FILE 만 바꿔 재실행
// 12-07 사용자 : svg 는 깨져 보여 PNG 로 (모비온 업로드 주소, 로컬 파일 없음)
const LOGO_FILE = { color: 'https://img.mobon.net/newAd/img/kcar_logo.png', white: 'https://img.mobon.net/newAd/img/kcar_logo_white.png' };
// 대체 배너 이미지 : 서버에 없는 사이즈는 가격있음 폴더와 같은 파일로
const FALLBACK = { '300x100': '320x100', '300x50': '720x120', '234x60': '300x65' };
const logoSvg = white => `<img alt="K Car" src="${white ? LOGO_FILE.white : LOGO_FILE.color}">`;
let WHITE_LOGO = false;
// 사진 칸 비율 16:10 — K Car 3D 컷(main780.jpg)은 3:2 꽉 찬 사진, 실사(kcar_xxx_045.jpg)는 16:9
// 16:9 칸은 3D 컷 위아래 8% 가 잘려 지붕·바퀴가 깎임 → 16:10 으로 3% 씩만. 16:9 실사는 양옆 5% 씩 잘림(OK)
const RATIO = 1.6;
const IW = h => Math.round(h * RATIO);
const RED = '#C3202F', INK = '#17181A', SUB = '#44474D', LIGHT = '#F4F4F5', LINE = '#C9CCD2';

// ───────── 미리보기 상품 (ui) ─────────
const CARS = [
	{ img: 'https://img.kcar.com/3dcarpicture/2026/12/143/61447719_1/main/main780.jpg', pnm: 'G80 (RG3)', price: '28,500,000원', price2: '27,100,000원', disc: '5' },
	{ img: 'https://img.kcar.com/3dcarpicture/2026/10/164/61432034_1/main/main780.jpg', pnm: '모델 Y 주니퍼', price: '48,800,000원', price2: '45,900,000원', disc: '6' },
	{ img: 'https://img.kcar.com/carpicture/carpicture04/pic6144/kcar_61446979_045.jpg', pnm: '더 뉴 QM6', price: '11,900,000원', price2: '10,900,000원', disc: '8' },
	{ img: 'https://img.kcar.com/3dcarpicture/2026/12/095/61448733_1/main/main780.jpg', pnm: '그랜저 (GN7) 하이브리드', price: '36,900,000원', price2: '34,900,000원', disc: '5' },
	{ img: 'https://img.kcar.com/carpicture/carpicture04/pic6144/kcar_61442838_045.jpg', pnm: '쏘렌토 4세대', price: '31,500,000원', price2: '29,900,000원', disc: '5' },
	{ img: 'https://img.kcar.com/carpicture/carpicture04/pic6144/kcar_61446490_045.jpg', pnm: '아반떼 (CN7)', price: '17,900,000원', price2: '16,900,000원', disc: '6' },
];

// n 번 상품 값 — ui 는 실제 값, dev 는 치환 태그
const prod = (n, dev) => dev
	? { img: `{{img${n}}}`, pnm: `{{pnm${n}}}`, price: `{{price${n}}}`, price2: `{{price2_${n}}}`, disc: `{{discount${n}}}`, box: `{{box${n}}}`, purl: `{{purl${n}}}`, pcode: ` data-pcode="{{pcode${n}}}"` }
	: { img: CARS[n - 1].img, pnm: CARS[n - 1].pnm, price: CARS[n - 1].price, price2: CARS[n - 1].price2, disc: CARS[n - 1].disc, box: '', purl: 'javascript:void(0)', pcode: '' };

// ───────── 조각 ─────────
// dev : 배너 전체(.mobon_reset)는 상품 1 링크, 상품 칸은 자기 링크(바깥으로 안 번지게)
const click = (p, dev) => dev ? ` onclick="event.stopPropagation();window.open('${p.purl}')"` : '';
const imgTag = (p, dev, alt) => `<img class="img" src="${p.img}"${p.pcode} alt="${dev ? p.pnm : (alt || '차량 이미지')}">`;
const logo = (dev, extra = '') => `<div class="shop_logo${extra}">${logoSvg(WHITE_LOGO)}</div>`;
const priceBox = p => `<div class="price_box${MAN ? ' man' : ''} ${p.box}">
						<div class="sale_price">${p.price2}</div>
						<div class="original_price">${p.price}</div>
					</div>`;
const pill = '<div class="badge">직영중고차</div>';
// 만원 단위 표기 (시안에서 2,850만원 으로 쓴 사이즈) — 생성 루프에서 사이즈마다 세팅, 배너 안 스크립트가 숫자를 만원으로 바꿈
let MAN = false;
const COPY = '대한민국 No.1 직영 중고차플랫폼';

// 가격 CSS — 최종 가격 하나만 (정가 상품 : original_price · .sale 할인 상품 : sale_price). 2026-12-07 사용자 "할인률 · 할인 전 가격 빼줘"
const priceCss = (fs_, col = INK) => `
		.price_box {
			display: flex;
			align-items: baseline;
			white-space: nowrap;
		}

		.sale_price,
		.sale .original_price {
			display: none;
		}

		.original_price,
		.sale .sale_price {
			font-size: ${fs_}px;
			font-weight: 900;
			letter-spacing: -0.5px;
			color: ${col};
		}

		.sale .sale_price {
			display: block;
		}`;

// PNG 로고는 위아래 8/67 이 투명 여백이라 칸을 67/51 배 키워 보이는 크기를 맞춤
const logoCss = (fs_, col = INK) => `
		.shop_logo {
			display: flex;
			align-items: center;
			height: ${Math.round(fs_ * 1.2 * 67 / 51)}px;
			font-size: ${fs_}px;
			font-weight: 900;
			letter-spacing: -0.3px;
			color: ${col};
			white-space: nowrap;
			cursor: pointer;
		}

		.shop_logo img {
			display: block;
			height: 100%;
			width: auto;
		}`;

const btnCss = (h, px, fs_, r, full) => `
		.shop_btn {
			flex: none;
			${full ? 'width: 100%;' : ''}
			height: ${h}px;
			font-family: inherit;
			font-size: ${fs_}px;
			font-weight: 700;
			color: #ffffff;
			border: 0;
			border-radius: ${r}px;
			background: ${RED};
			padding: 0 ${px}px;
			white-space: nowrap;
			cursor: pointer;
		}`;

const pillCss = (fs_, px = 8) => `
		.badge {
			font-size: ${fs_}px;
			font-weight: 700;
			color: ${RED};
			border: 1px solid ${RED};
			border-radius: 999px;
			padding: 1px ${px}px;
			white-space: nowrap;
		}`;

const pnmCss = (fs_, col = SUB) => `
		.pnm {
			min-width: 0;
			font-size: ${fs_}px;
			font-weight: 500;
			color: ${col};
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
		}`;

// object-fit cover 로 잘라 그리면 크롬이 축소를 계단지게 그림 → 칸은 flex 가운데, 사진은 한 변만 100% 로 맞추고 넘치는 쪽을 칸이 자름
// 칸보다 가로로 긴 사진은 .wide(세로 100%), 아니면 가로 100% — 배너 안 스크립트가 토글
const imgCss = `
		.img_wrap {
			position: relative;
			display: flex;
			align-items: center;
			justify-content: center;
			flex: none;
			overflow: hidden;
		}

		.img {
			position: relative;
			display: block;
			flex: none;
			width: 100%;
			height: auto;
			z-index: 1;
		}

		.img.wide {
			width: auto;
			height: 100%;
		}`;

// ───────── 문서 틀 ─────────
const doc = (w, h, css, body, dev) => `<!DOCTYPE html>
<html lang="ko">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>구글RTB 배너</title>
	<style>
		/* 1. 웹 폰트 */
		@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");

		/* 2. 배너 & 이미지 규격 */
		:root {
			--width: ${w}px;
			--height: ${h}px;
		}

		/* 3. 공통사항 */
		* {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
		}

		.mobonLogo {
			position: absolute;
			top: 2px;
			right: 2px;
			width: 11px;
			height: 11px;
			background: url('https://img.mobon.net/newAd/img/logoImg/mobonLogo02.png') center center;
			background-size: 11px 11px;
			opacity: 0.8;
			z-index: 1001;
			cursor: pointer;
		}

		.mobonLogo:hover {
			width: 73px;
			height: 15px;
			background: url('https://img.mobon.net/newAd/img/logoImg/mobonLogo_over02.png') center center;
			background-size: 73px 15px;
		}

		/* 4. 해당 사이즈 배너 */
		.mobon_reset {
			position: relative;
			width: var(--width);
			height: var(--height);
			font-family: "pretendard";
			line-height: 1.25;
			color: ${INK};
			background: #ffffff;
			overflow: hidden;
			cursor: pointer;
		}

		.mobon_banner {
			cursor: pointer;
		}
${css}${dev ? `
		/* 5. 대체 배너 */
		.fallback_banner {
			display: none;
			position: relative;
			width: var(--width);
			height: var(--height);
			overflow: hidden;
		}

		.fallback_link {
			display: block;
			width: 100%;
			height: 100%;
			cursor: pointer;
		}

		.fallback_banner img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}` : ''}
	</style>
</head>

<body>
	<div class="mobon_reset"${dev ? ` id="noHiddenMobon" onclick="window.open('{{purl1}}')"` : ''}>
		<div class="mobonLogo" onclick="event.stopPropagation();window.open('{{HTTP}}/ad/linfo.php')"></div>
${body}
	</div>
	<!-- 사진 맞춤 : 칸보다 가로로 긴 사진은 세로 기준 -->
	<script>
		document.querySelectorAll('.img').forEach(img => {
			const fit = () => {
				const box = img.parentElement;
				if (img.naturalWidth && box) img.classList.toggle('wide', img.naturalWidth / img.naturalHeight > box.clientWidth / box.clientHeight);
			};
			img.complete ? fit() : img.addEventListener('load', fit);
		});
	</script>
${dev ? `	<!-- 할인 판정 : box 값이 sale · saleBox 등이면 .sale, 치환 안 됐으면 할인가 < 정가 로 -->
	<script>
		document.querySelectorAll('.price_box').forEach(box => {
			const tag = [...box.classList].find(c => !/^(price_box|man)$/.test(c)) || '';
			const num = el => parseInt((el ? el.textContent : '').replace(/[^0-9]/g, ''), 10) || 0;
			const sale = num(box.querySelector('.sale_price')), org = num(box.querySelector('.original_price'));
			const isSale = sale > 0 && (!tag || tag.indexOf('{{') === 0 ? sale < org : /sale/i.test(tag));
			box.classList.toggle('sale', isSale);
		});
	</script>
` : ''}${MAN ? `
	<!-- 만원 단위 -->
	<script>
		document.querySelectorAll('.man .original_price, .man .sale_price').forEach(el => {
			const n = parseInt(el.textContent.replace(/[^0-9]/g, ''), 10);
			if (n >= 10000) el.textContent = Math.round(n / 10000).toLocaleString('ko-KR') + '만원';
		});
	</script>` : ''}${dev ? `
	<!-- 노출 추적 태그 -->
	{{wp_imgtag}}

	<!-- 대체 배너 영역 -->
	<div class="fallback_banner" id="hiddenMobon">
		<div class="mobonLogo" onclick="window.open('{{HTTP}}/ad/linfo.php')"></div>
		<div class="fallback_link" onclick="window.open('https://mobon.net/bridge/')">
			<img src="{{HTTP}}/servlet/image/mobon/${FALLBACK[w + 'x' + h] || w + 'x' + h}.png" alt="대체배너">
		</div>
	</div>

	<!--  이미지 에러 감지 -->
	<script>
		(() => {
			const mainBanner = document.getElementById('noHiddenMobon');
			const fallbackBanner = document.getElementById('hiddenMobon');
			const images = document.querySelectorAll('.img');

			let isFallbackTriggered = false;

			const handleImageError = (event) => {
				if (isFallbackTriggered) return;
				isFallbackTriggered = true;

				const pcode = event.target.dataset.pcode || '';

				if (mainBanner) mainBanner.style.display = 'none';
				if (fallbackBanner) fallbackBanner.style.display = 'block';

				const errorUrl =
					\`{{HTTP_DR}}/rtbShop?uid=\${encodeURIComponent("{{UUID}}")}&u={{USER}}&pc=\${pcode}&itlTpCode={{ITL_TP_CODE}}\`;
				(new Image()).src = errorUrl;
			};

			images.forEach(img => {
				if (img.complete && img.naturalHeight === 0) {
					handleImageError({
						target: img
					});
				} else {
					img.addEventListener('error', handleImageError);
				}
			});
		})();
	</script>` : ''}
</body>

</html>
`;

// ───────── 레이아웃 ─────────
// A 풀샷 기본형 : 로고 + 직영중고차 핀 / 사진 가로폭 꽉 / 차명 · 가격 + 버튼
const layoutA = (s, dev) => {
	const p = prod(1, dev);
	const css = `
		.mobon_banner {
			display: flex;
			flex-direction: column;
			width: 100%;
			height: 100%;
		}

		.head {
			display: flex;
			align-items: center;
			justify-content: space-between;
			height: ${s.hh}px;
			padding: 0 ${s.pad}px;
		}
${logoCss(s.logo)}
${pillCss(s.pill, s.pillPx || 8)}
${imgCss}
		.img_wrap {
			width: ${s.w}px;
			height: ${s.ih}px;
		}

		.foot {
			display: flex;
			flex: 1;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			padding: 0 ${s.pad}px;
		}

		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: ${s.textGap ?? (s.h - s.hh - s.ih <= 38 ? 3 : 2)}px;
			min-width: 0;
		}
${pnmCss(s.pnm)}
${priceCss(s.price)}
${btnCss(s.btnH, s.btnPx, s.btnFs, s.r)}`;
	const body = `		<div class="mobon_banner"${click(p, dev)}>
			<div class="head">
				${logo(dev)}
				${pill}
			</div>
			<div class="img_wrap">${imgTag(p, dev)}</div>
			<div class="foot">
				<div class="text_wrap">
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>
				<button type="button" class="shop_btn">차량 보기</button>
			</div>
		</div>`;
	return { css, body };
};

// B 최근 본 차량형 (300x250) : 대표 1 + 함께 본 차량 썸네일 4 (상품 2~5)
const layoutB = (s, dev) => {
	const p = prod(1, dev);
	const thumbs = [2, 3, 4, 5].map(n => { const q = prod(n, dev); return `<div class="thumb mobon_banner"${click(q, dev)}>${imgTag(q, dev)}</div>`; }).join('\n					');
	const css = `
		.mobon_reset {
			background: ${LIGHT};
		}

		.mobon_banner_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			height: 100%;
			padding: 12px 10px;
		}

		.head {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}
${logoCss(16)}
		.badge {
			font-size: 10px;
			font-weight: 700;
			color: #ffffff;
			background: ${INK};
			border-radius: 3px;
			padding: 2px 7px;
			white-space: nowrap;
		}

		.card {
			display: flex;
			align-items: center;
			background: #ffffff;
			border-radius: 6px;
			overflow: hidden;
		}
${imgCss}
		.card .img_wrap {
			width: ${IW(108)}px;
			height: 108px;
		}

		.info_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;
			min-width: 0;
			height: 108px;
			padding: 8px;
		}

		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: 2px;
			min-width: 0;
		}
${pnmCss(11)}
${priceCss(15)}
${btnCss(26, 0, 11, 4, true)}
		.thumb_wrap {
			display: flex;
			flex-direction: column;
			gap: 5px;
		}

		.thumb_title {
			font-size: 12px;
			font-weight: 700;
			color: ${SUB};
			white-space: nowrap;
		}

		.thumb_list {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		.thumb {
			position: relative;
			flex: 1;
			min-width: 0;
			aspect-ratio: ${RATIO};
			border-radius: 3px;
			overflow: hidden;
		}`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="head">
				${logo(dev)}
				<div class="badge">최근 본 차량</div>
			</div>
			<div class="card mobon_banner"${click(p, dev)}>
				<div class="img_wrap">${imgTag(p, dev)}</div>
				<div class="info_wrap">
					<div class="text_wrap">
						<p class="pnm">${p.pnm}</p>
						${priceBox(p)}
					</div>
					<button type="button" class="shop_btn">자세히 보기</button>
				</div>
			</div>
			<div class="thumb_wrap">
				<div class="thumb_title">함께 본 차량</div>
				<div class="thumb_list">
					${thumbs}
				</div>
			</div>
		</div>`;
	return { css, body };
};

// C 스펙형 (300x250) : 검정 바탕 · 사진 + 차명 · 스펙 칩 · 가격 + 바로가기
// 스펙 칩([연식] [주행거리] [연료]) 은 치환 태그가 없어 임시 문구 — 상품 데이터 확정 후 치환
const layoutC = (s, dev) => {
	const p = prod(1, dev);
	const css = `
		.mobon_reset {
			background: ${INK};
			color: #ffffff;
		}

		.mobon_banner {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			height: 100%;
			padding: 14px;
		}
${logoCss(17, '#ffffff')}
		.row {
			display: flex;
			align-items: flex-start;
			gap: 10px;
		}
${imgCss}
		.img_wrap {
			width: ${IW(99)}px;
			height: 99px;
			border-radius: 4px;
		}

		.info_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;
			min-width: 0;
			height: 99px;
		}
${pnmCss(13, '#ffffff')}
		.pnm {
			font-weight: 700;
		}

		.spec {
			display: flex;
			flex-direction: column;
			gap: 4px;
		}

		.spec_item {
			width: fit-content;
			font-size: 10px;
			color: ${LINE};
			border: 1px solid #55585F;
			border-radius: 4px;
			padding: 2px 7px;
			white-space: nowrap;
		}

		.foot {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
		}
${priceCss(19, '#ffffff')}
${btnCss(32, 18, 12, 5)}`;
	const body = `		<div class="mobon_banner"${click(p, dev)}>
			${logo(dev)}
			<div class="row">
				<div class="img_wrap">${imgTag(p, dev)}</div>
				<div class="info_wrap">
					<p class="pnm">${p.pnm}</p>
					<!-- 스펙 데이터 확정 전 임시 문구 -->
					<div class="spec">
						<div class="spec_item">[연식]</div>
						<div class="spec_item">[주행거리]</div>
						<div class="spec_item">[연료]</div>
					</div>
				</div>
			</div>
			<div class="foot">
				${priceBox(p)}
				<button type="button" class="shop_btn">바로가기</button>
			</div>
		</div>`;
	return { css, body };
};

// D 상시 문구형 (300x250) : 빨간 띠 + 상품 2 + 로고 · 전체 차량 보기
const layoutD = (s, dev) => {
	const cells = [1, 2].map(n => { const p = prod(n, dev); return `<div class="mobon_banner"${click(p, dev)}>
					<div class="img_wrap">${imgTag(p, dev)}</div>
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>`; }).join('\n				');
	const p1 = prod(1, dev);
	const css = `
		.mobon_banner_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			height: 100%;
		}

		.brand_bar {
			display: flex;
			align-items: center;
			flex: none;
			height: 40px;
			font-size: 13px;
			font-weight: 800;
			color: #ffffff;
			background: ${RED};
			padding: 0 12px;
			white-space: nowrap;
		}

		.row {
			display: flex;
			align-items: flex-start;
			gap: 10px;
			padding: 0 12px;
		}

		.mobon_banner {
			display: flex;
			flex-direction: column;
			width: 133px;
		}
${imgCss}
		.img_wrap {
			width: 133px;
			height: ${Math.round(133 / RATIO)}px;
			border-radius: 4px;
		}
${pnmCss(12)}
		.pnm {
			margin-top: 7px;
		}
${priceCss(16)}
		.foot {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0 12px 10px;
		}
${logoCss(15)}
		.shop_btn {
			height: 24px;
			font-family: inherit;
			font-size: 10px;
			font-weight: 700;
			color: ${INK};
			border: 1px solid ${INK};
			border-radius: 3px;
			background: #ffffff;
			padding: 0 10px;
			white-space: nowrap;
			cursor: pointer;
		}`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="brand_bar">${COPY}</div>
			<div class="row">
				${cells}
			</div>
			<div class="foot">
				${logo(dev)}
				<button type="button" class="shop_btn"${click(p1, dev)}>전체 차량 보기</button>
			</div>
		</div>`;
	return { css, body };
};

// 970x250 2구 · 4구 : 왼쪽 빨간 브랜드 패널 + 상품 칸 (로고는 흰 칸 안)
const layoutPanelRow = (s, dev) => {
	const cells = Array.from({ length: s.n }, (_, i) => { const p = prod(i + 1, dev); return `<div class="mobon_banner"${click(p, dev)}>
					<div class="img_wrap">${imgTag(p, dev)}</div>
					${s.n === 2 ? `<div class="text_wrap">
						<p class="pnm">${p.pnm}</p>
						${priceBox(p)}
					</div>` : `<p class="pnm">${p.pnm}</p>
					${priceBox(p)}`}
				</div>`; }).join('\n				');
	const p1 = prod(1, dev);
	const css = `
		.mobon_banner_wrap {
			display: flex;
			align-items: center;
			height: 100%;
		}

		.brand_panel {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1 0 ${s.panelW}px;
			height: 100%;
			background: ${RED};
			padding: ${s.panelPad}px;
		}
${logoCss(s.logo, '#ffffff')}

		.copy {
			font-size: ${s.copy}px;
			font-weight: 700;
			color: #ffffff;
			white-space: nowrap;
		}
${btnCss(s.btnH, 0, s.btnFs, s.r, true)}
		.shop_btn {
			color: ${RED};
			background: #ffffff;
		}

		.row {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: ${s.gap}px;
			padding: 0 ${s.rowPad}px;
		}

		.mobon_banner {
			display: flex;
			flex-direction: column;
			width: ${s.iw}px;
		}
${imgCss}
		.img_wrap {
			width: ${s.iw}px;
			height: ${s.ih}px;
			border-radius: 4px;
		}

		.text_wrap {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			margin-top: 7px;
		}
${pnmCss(s.pnm)}
		${s.n === 2 ? '' : `.pnm {
			margin-top: 8px;
		}`}
${priceCss(s.price)}${s.n === 2 ? '' : `
		.price_box {
			margin-top: 2px;
		}`}`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="brand_panel">
				${logo(dev)}
				<div class="copy">대한민국 No.1<br>직영 중고차플랫폼</div>
				<button type="button" class="shop_btn"${click(p1, dev)}>전체 차량 보기</button>
			</div>
			<div class="row">
				${cells}
			</div>
		</div>`;
	return { css, body };
};

// 970x250 1구 : 사진 왼쪽 꽉 + 오른쪽 글자
const layout970One = (s, dev) => {
	const p = prod(1, dev);
	const css = `
		.mobon_banner {
			display: flex;
			align-items: center;
			width: 100%;
			height: 100%;
		}
${imgCss}
		.img_wrap {
			width: ${IW(250)}px;
			height: 250px;
		}

		.info_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;
			min-width: 0;
			height: 100%;
			padding: 22px 28px;
		}

		.head {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}
${logoCss(24)}
${pillCss(12)}
		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: 4px;
			min-width: 0;
		}
${pnmCss(20)}
${priceCss(34)}
		.original_price,
		.sale .sale_price {
			letter-spacing: -1px;
		}

		.foot {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 10px;
		}

		.copy {
			font-size: 13px;
			font-weight: 500;
			color: ${SUB};
			white-space: nowrap;
		}
${btnCss(44, 26, 17, 6)}`;
	const body = `		<div class="mobon_banner"${click(p, dev)}>
			<div class="img_wrap">${imgTag(p, dev)}</div>
			<div class="info_wrap">
				<div class="head">
					${logo(dev)}
					${pill}
				</div>
				<div class="text_wrap">
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>
				<div class="foot">
					<div class="copy">${COPY}</div>
					<button type="button" class="shop_btn">차량 보기</button>
				</div>
			</div>
		</div>`;
	return { css, body };
};

// 가로 1구 (728x90 · 468x60 · 320x50 · 300x50 · 234x60) : 사진 | 로고 · 차명 · 가격 | 버튼
const layoutStrip = (s, dev) => {
	const p = prod(1, dev);
	const is728 = s.w === 728;
	const css = `
		.mobon_banner {
			display: flex;
			align-items: center;
			width: 100%;
			height: 100%;
		}
${imgCss}
		.img_wrap {
			width: ${s.iw || IW(s.h)}px;
			height: ${s.h}px;
		}

		.info_wrap {
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex: 1;
			min-width: 0;
			gap: ${s.gap || 8}px;
			padding: 0 ${s.pad}px;
		}
${s.logo ? logoCss(s.logo) : ''}
${s.pill ? pillCss(s.pill, 6) : ''}
		.head {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		.text_wrap {
			display: flex;
			flex-direction: ${is728 ? 'row' : 'column'};
			${is728 ? 'align-items: baseline;\n			gap: 8px;' : `gap: ${s.h <= 60 ? 3 : 4}px;`}
			min-width: 0;
		}

		.col {
			display: flex;
			flex-direction: column;
			gap: 6px;
			min-width: 0;
		}
${pnmCss(s.pnm)}
${priceCss(s.price)}
		${s.copy ? `.copy {
			font-size: ${s.copy}px;
			font-weight: 500;
			color: ${SUB};
			white-space: nowrap;
		}` : ''}
${btnCss(s.btnH, s.btnPx, s.btnFs, s.r)}`;
	const text = `<div class="text_wrap">
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>`;
	const body = `		<div class="mobon_banner"${click(p, dev)}>
			<div class="img_wrap">${imgTag(p, dev)}</div>
			<div class="info_wrap">
				${is728 ? `<div class="col">
					<div class="head">
						${logo(dev)}
						${pill}
					</div>
					${text}
				</div>
				<div class="copy">${COPY}</div>` : `${s.logo ? logo(dev) : ''}
				${text}`}
				<button type="button" class="shop_btn">차량 보기</button>
			</div>
		</div>`;
	return { css, body };
};

// 가로 2구 (728x90 · 468x60) : 빨간 로고 칸 + 상품 2 (사진 | 차명 · 가격 · 자세히 보기)
const layoutStrip2 = (s, dev) => {
	const cells = [1, 2].map(n => { const p = prod(n, dev); return `<div class="mobon_banner"${click(p, dev)}>
				<div class="img_wrap">${imgTag(p, dev)}</div>
				<div class="text_wrap">
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}${s.more ? `
					<div class="more">자세히 보기 ›</div>` : ''}
				</div>
			</div>`; }).join('\n			');
	const css = `
		.mobon_banner_wrap {
			display: flex;
			align-items: center;
			height: 100%;
		}

		.brand_panel {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			flex: none;
			gap: 3px;
			width: ${s.panelW}px;
			height: 100%;
			background: ${RED};
		}
${logoCss(s.logo, '#ffffff')}

		.mobon_banner {
			display: flex;
			align-items: center;
			width: ${s.cellW}px;
			height: 100%;
		}
${imgCss}
		.img_wrap {
			width: ${s.iw || IW(s.h)}px;
			height: ${s.h}px;
		}

		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: ${s.h <= 60 ? 3 : 2}px;
			flex: 1;
			min-width: 0;
			padding: 0 ${s.pad}px;
		}
${pnmCss(s.pnm)}
${priceCss(s.price)}
		.more {
			font-size: 10px;
			font-weight: 700;
			color: ${RED};
			white-space: nowrap;
			margin-top: ${s.more ? 2 : 4}px;
		}`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="brand_panel">
				${logo(dev)}
			</div>
			${cells}
		</div>`;
	return { css, body };
};

// 300x600 1구 + 썸네일 4 (상품 2~5)
const layout300600A = (s, dev) => {
	const p = prod(1, dev);
	const thumbs = [2, 3, 4, 5].map(n => { const q = prod(n, dev); return `<div class="thumb mobon_banner"${click(q, dev)}>${imgTag(q, dev)}</div>`; }).join('\n						');
	const css = `
		.mobon_banner_wrap {
			display: flex;
			flex-direction: column;
			height: 100%;
		}

		.head {
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex: none;
			height: 50px;
			padding: 0 16px;
		}
${logoCss(20)}
${pillCss(11)}
${imgCss}
		.main .img_wrap {
			width: 300px;
			height: ${Math.round(300 / RATIO)}px;
		}

		.info_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;
			padding: 12px 16px 14px;
		}

		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: 0;
			min-width: 0;
		}
${pnmCss(16)}
${priceCss(21)}
		.original_price,
		.sale .sale_price {
			line-height: 1.15;
			letter-spacing: -0.8px;
		}
${btnCss(38, 0, 16, 6, true)}
		.shop_btn {
			margin-top: 6px;
		}

		.thumb_wrap {
			display: flex;
			flex-direction: column;
			gap: 6px;
			margin-top: 15px;
		}

		.thumb_title {
			font-size: 13px;
			font-weight: 700;
			color: ${SUB};
			white-space: nowrap;
		}

		.thumb_list {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 8px;
		}

		.thumb {
			position: relative;
			width: 100%;
			aspect-ratio: ${RATIO};
			border-radius: 4px;
			overflow: hidden;
		}

		.brand_bar {
			display: flex;
			align-items: center;
			justify-content: center;
			flex: none;
			height: 40px;
			font-size: 12px;
			font-weight: 800;
			color: #ffffff;
			background: ${RED};
			white-space: nowrap;
		}`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="head">
				${logo(dev)}
				${pill}
			</div>
			<div class="main mobon_banner"${click(p, dev)}>
				<div class="img_wrap">${imgTag(p, dev)}</div>
			</div>
			<div class="info_wrap">
				<div class="text_wrap mobon_banner"${click(p, dev)}>
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>
				<button type="button" class="shop_btn"${click(p, dev)}>차량 보기</button>
				<div class="thumb_wrap">
					<div class="thumb_title">함께 본 차량</div>
					<div class="thumb_list">
						${thumbs}
					</div>
				</div>
			</div>
			<div class="brand_bar">${COPY}</div>
		</div>`;
	return { css, body };
};

// 세로 N구 (300x600 2구 · 160x600 3구 · 120x600 3구) : 로고 / 상품 칸 세로 / 빨간 하단 띠
const layoutTower = (s, dev) => {
	const cells = Array.from({ length: s.n }, (_, i) => { const p = prod(i + 1, dev); return `<div class="mobon_banner"${click(p, dev)}>
				<div class="img_wrap">${imgTag(p, dev)}</div>
				<div class="info_wrap">
					<div class="text_wrap">
						<p class="pnm">${p.pnm}</p>
						${priceBox(p)}
					</div>
					${s.more ? `<div class="more">자세히 보기 ›</div>` : `<button type="button" class="shop_btn">차량 보기</button>`}
				</div>
			</div>`; }).join('\n			');
	const wide = s.w === 300;
	const css = `
		.mobon_banner_wrap {
			display: flex;
			flex-direction: column;
			height: 100%;
		}

		.head {
			display: flex;
			align-items: center;
			justify-content: ${wide ? 'space-between' : 'center'};
			flex: none;
			height: ${s.hh}px;
			${wide ? 'padding: 0 16px;' : ''}
		}
${logoCss(s.logo)}
${wide ? pillCss(11) : ''}
		.mobon_banner {
			display: flex;
			flex-direction: column;
		}
${imgCss}
		.img_wrap {
			width: ${s.w}px;
			height: ${Math.round(s.w / RATIO)}px;
		}

		.info_wrap {
			display: flex;
			${wide ? `align-items: center;
			justify-content: space-between;
			gap: 8px;
			height: ${s.infoH}px;
			padding: 0 16px;` : `flex-direction: column;
			padding: ${s.infoPad};`}
		}

		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: ${s.textGap ?? 2}px;
			min-width: 0;
		}
${pnmCss(s.pnm)}
${priceCss(s.price)}
		.more {
			font-size: 10px;
			font-weight: 700;
			color: ${RED};
			white-space: nowrap;
			margin-top: 4px;
		}
${btnCss(s.btnH, s.btnPx, s.btnFs, s.r, !wide)}
		${!wide ? `.shop_btn {
			margin-top: ${s.btnTop ?? 6}px;
		}` : ''}

		.brand_bar {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			flex: 1;
			gap: 2px;
			padding: 8px 0;
			font-size: ${s.copy}px;
			font-weight: 800;
			color: #ffffff;
			background: ${RED};
			white-space: nowrap;
		}${s.allBtn ? `

		.brand_bar {
			justify-content: space-between;
			padding: 18px 12px 14px;
		}

		.brand_copy {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 2px;
		}

		.all_btn {
			width: 100%;
			height: ${s.allBtnH || s.btnH}px;
			border: 0;
			border-radius: ${s.r}px;
			background: #ffffff;
			font-family: inherit;
			font-size: ${s.btnFs}px;
			font-weight: 700;
			color: ${RED};
			cursor: pointer;
		}` : ''}`;
	const copy = s.w === 120 || s.w === 160 ? '<span>대한민국 No.1</span><span>직영 중고차플랫폼</span>' : `<span>${COPY}</span>`;
	const body = `		<div class="mobon_banner_wrap">
			<div class="head">
				${logo(dev)}${wide ? `
				${pill}` : ''}
			</div>
			${cells}
			<div class="brand_bar">${s.allBtn ? `<div class="brand_copy">${copy}</div>
				<button type="button" class="all_btn">전체 차량 보기</button>` : copy}</div>
		</div>`;
	return { css, body };
};

// 모바일 (300x150 · 320x100 · 300x100) : 사진 왼쪽 | 로고 · 차명 · 가격 · 버튼 세로
const layoutMobile = (s, dev) => {
	const p = prod(1, dev);
	const css = `
		.mobon_banner {
			display: flex;
			align-items: center;
			width: 100%;
			height: 100%;
		}
${imgCss}
		.img_wrap {
			width: ${s.iw || IW(s.h)}px;
			height: ${s.h}px;${s.ih ? `
			background: #DDDDE0;
		}

		.img_box {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 100%;
			height: ${s.ih}px;
			overflow: hidden;` : ''}
		}

		.info_wrap {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;
			min-width: 0;
			height: 100%;
			padding: ${s.pad};
		}
${logoCss(s.logo)}
		.text_wrap {
			display: flex;
			flex-direction: column;
			gap: ${s.textGap ?? (s.h <= 100 ? 3 : 2)}px;${s.textTop ? `
			margin-top: ${s.textTop}px;` : ''}
			min-width: 0;
		}
${pnmCss(s.pnm)}
${priceCss(s.price)}
${btnCss(s.btnH, 0, s.btnFs, s.r, true)}`;
	const body = `		<div class="mobon_banner"${click(p, dev)}>
			<div class="img_wrap">${s.ih ? `<div class="img_box">${imgTag(p, dev)}</div>` : imgTag(p, dev)}</div>
			<div class="info_wrap">
				${logo(dev)}
				<div class="text_wrap">
					<p class="pnm">${p.pnm}</p>
					${priceBox(p)}
				</div>
				<button type="button" class="shop_btn">차량 보기</button>
			</div>
		</div>`;
	return { css, body };
};

// ───────── 사이즈 · 시안 목록 (사이즈에 여러 시안이면 _a _b _c _d) ─────────
const LIST = [
	// 정방형 · 사각형
	{ w: 336, h: 280, f: layoutA, label: 'A 풀샷 기본형 · 1구', hh: 36, pad: 12, logo: 19, pill: 12, ih: 184, textGap: 1, pnm: 12, price: 19, btnH: 32, btnPx: 14, btnFs: 13, r: 5 },
	{ w: 300, h: 250, v: 'a', f: layoutA, label: 'A 풀샷 기본형 · 1구', hh: 32, pad: 12, logo: 17, pill: 11, ih: 164, textGap: 1, pnm: 11, price: 17, btnH: 28, btnPx: 12, btnFs: 12, r: 4 },
	{ w: 300, h: 250, v: 'b', f: layoutB, man: true, label: 'B 최근 본 차량형 · 1구+썸네일 4', n: 5 },
	// 옛 300x250_c 스펙형은 12-08 삭제(layoutC 코드만 남김) → 12-08 상시 문구형(옛 _d)을 _c 로 이름 바꿈
	{ w: 300, h: 250, v: 'c', f: layoutD, man: true, label: 'C 상시 문구형 · 2구', n: 2 },
	{ w: 250, h: 250, f: layoutA, label: 'A · 1구', hh: 34, pad: 12, logo: 16, pill: 10, pillPx: 7, ih: 156, pnm: 12, price: 18, btnH: 30, btnPx: 12, btnFs: 12, r: 4 },
	{ w: 200, h: 200, f: layoutA, label: 'A · 1구', hh: 26, pad: 8, logo: 13, pill: 9, pillPx: 6, ih: 125, pnm: 10, price: 14, btnH: 24, btnPx: 8, btnFs: 10, r: 3 },
	// 가로형
	{ w: 970, h: 250, v: 'a', f: layoutPanelRow, whiteLogo: true, label: '2구 (운영 안내 기준)', n: 2, panelW: 230, panelPad: 22, logo: 26, copy: 16, btnH: 36, btnFs: 13, r: 5, gap: 16, rowPad: 16, iw: 312, ih: 195, pnm: 14, price: 17 },
	{ w: 970, h: 250, v: 'b', f: layout970One, label: '1구' },
	{ w: 970, h: 250, v: 'c', f: layoutPanelRow, man: true, whiteLogo: true, label: '4구', n: 4, panelW: 170, panelPad: 16, logo: 22, copy: 12, btnH: 30, btnFs: 11, r: 4, gap: 10, rowPad: 15, iw: 185, ih: 116, pnm: 12, price: 15 },
	{ w: 728, h: 90, v: 'a', f: layoutStrip, label: '1구', pad: 16, logo: 16, pill: 9, pnm: 12, price: 17, copy: 11, btnH: 34, btnPx: 16, btnFs: 13, r: 5 },
	{ w: 728, h: 90, v: 'b', f: layoutStrip2, whiteLogo: true, label: '2구', n: 2, panelW: 104, man: true, logo: 15, cellW: 312, pad: 12, pnm: 12, price: 16, more: true },
	{ w: 468, h: 60, v: 'a', f: layoutStrip, label: '1구', pad: 12, logo: 13, pnm: 11, price: 14, btnH: 28, btnPx: 12, btnFs: 11, r: 4 },
	{ w: 468, h: 60, v: 'b', f: layoutStrip2, whiteLogo: true, label: '2구', n: 2, panelW: 68, man: true, logo: 10, cellW: 200, pad: 8, pnm: 10, price: 13 },
	// 세로형
	{ w: 300, h: 600, v: 'a', f: layout300600A, label: '1구+썸네일 4', n: 5 },
	{ w: 300, h: 600, v: 'b', f: layoutTower, label: '2구', n: 2, hh: 48, logo: 20, infoH: 68, pnm: 13, price: 19, btnH: 32, btnPx: 14, btnFs: 12, r: 5, copy: 12 },
	// 2026-12-07 사용자 : 160x600 은 상품 3개
	{ w: 160, h: 600, v: 'a', f: layoutTower, man: true, label: '3구', textGap: 0, n: 3, hh: 40, logo: 16, infoPad: '8px 12px 8px', pnm: 12, price: 16, more: true, btnH: 28, btnPx: 0, btnFs: 11, r: 4, copy: 11 },
	{ w: 160, h: 600, v: 'b', f: layoutTower, man: true, label: '2구 · 전체 차량 보기', n: 2, allBtn: true, hh: 46, logo: 16, infoPad: '12px 12px 20px', btnTop: 8, pnm: 12, price: 16, btnH: 30, btnPx: 0, btnFs: 11, r: 4, copy: 13 },
	{ w: 120, h: 600, f: layoutTower, man: true, label: '3구', n: 3, hh: 40, logo: 15, infoPad: '8px 8px 12px', pnm: 11, price: 14, btnH: 24, btnPx: 0, btnFs: 10, r: 3, copy: 12 },
	// 모바일형
	{ w: 300, h: 150, f: layoutMobile, man: true, label: '1구', iw: 186, ih: 116, pad: '12px 10px', logo: 14, pnm: 11, price: 16, btnH: 26, btnFs: 11, r: 4 },
	{ w: 320, h: 100, f: layoutMobile, man: true, label: '1구', pad: '7px 10px', logo: 13, textTop: 6, textGap: 0, pnm: 11, price: 15, btnH: 22, btnFs: 10, r: 3 },
	{ w: 300, h: 100, f: layoutMobile, man: true, label: '1구', pad: '7px 10px', logo: 13, textTop: 6, textGap: 0, pnm: 11, price: 15, btnH: 22, btnFs: 10, r: 3 },
	{ w: 320, h: 50, f: layoutStrip, label: '1구', pad: 8, logo: 10, pnm: 10, price: 13, btnH: 26, btnPx: 8, btnFs: 10, r: 4 },
	{ w: 300, h: 50, f: layoutStrip, man: true, label: '1구', pad: 8, logo: 10, pnm: 10, price: 13, btnH: 26, btnPx: 8, btnFs: 10, r: 4 },
	{ w: 234, h: 60, f: layoutStrip, man: true, label: '1구', pad: 7, gap: 6, pnm: 10, price: 13, btnH: 22, btnPx: 5, btnFs: 9, r: 3 },
];

// ───────── 생성 ─────────
const files = [];
for (const s of LIST) {
	s.n = s.n || 1;
	const base = `openRtb_kcar_${s.w}_${s.h}${s.v ? '_' + s.v : ''}`;
	MAN = !!s.man;
	WHITE_LOGO = !!s.whiteLogo;
	for (const dev of [false, true]) {
		const { css, body } = s.f(s, dev);
		const html = doc(s.w, s.h, css, body, dev);
		const out = dev ? path.join(OUT_DEV, `${base}.html`) : path.join(OUT_UI, `${base}_ui.html`);
		fs.writeFileSync(out, html);
	}
	files.push({ ...s, base });
}
console.log(`kar: ${files.length} 시안 × ui/dev 생성`);
module.exports = { LIST: files };
