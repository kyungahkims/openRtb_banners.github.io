// K Car 단독 뷰 kar_banners_view.html (저장소 최상위) 생성 — 생성기도 같이 돎
// 실행 : node kcar/_register_view.js
// 12-08 광고주 전달용으로 다시 디자인 : 왼쪽 짙은 목차 + 밝은 본문, 규격별 한 줄, 개발 용어 없음
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { LIST } = require('./_gen_kcar.js');

const GROUPS = [
	['정사각 · 직사각형', s => s.w <= 336 && s.h >= 200 && s.h <= 280, [['336x280'], ['300x250'], ['250x250', '200x200']]],
	['가로형', s => s.w >= 468 && s.h <= 250],
	['세로형', s => s.h >= 480, [['300x600'], ['160x600', '120x600']]],
	['모바일', s => s.w <= 320 && s.h <= 150, [['300x150', '320x100', '300x100'], ['320x50', '300x50', '234x60']]],
];
const sizeKey = s => `${s.w}x${s.h}`;
const SIZES = new Set(LIST.map(sizeKey)).size;
const V = { a: 'A', b: 'B', c: 'C', d: 'D' };

// 본문 : 묶음 > 줄(규격 1개 또는 여러 개) > 규격 > 시안
const rows = () => {
	let out = '';
	GROUPS.forEach(([title, test, lines], gi) => {
		const items = LIST.filter(test);
		if (!items.length) return;
		const keys = [...new Set(items.map(sizeKey))];
		const rowsOf = lines || keys.map(k => [k]);
		out += `\n\t<section class="group" id="g${gi}">\n\t\t<h2>${title}</h2>\n`;
		for (const line of rowsOf) {
			out += `\t\t<div class="size">\n`;
			for (const key of line) {
				const vs = items.filter(s => sizeKey(s) === key);
				if (!vs.length) continue;
				const [w, h] = key.split('x');
				out += `\t\t\t<div class="blk" id="s${key}">
				<div class="dim"><b>${w}</b><i>×</i><b>${h}</b></div>
				<div class="set">
${vs.map(s => `					<figure>
						<iframe src="kcar/ui/${s.base}_ui.html" width="${s.w}" height="${s.h}" scrolling="no" title="${key}${s.v ? ' ' + V[s.v] : ''}"></iframe>
						${vs.length > 1 ? `<figcaption>시안 ${V[s.v]}</figcaption>` : ''}
					</figure>`).join('\n')}
				</div>
			</div>\n`;
			}
			out += `\t\t</div>\n`;
		}
		out += `\t</section>\n`;
	});
	return out;
};

// 왼쪽 목차 : 묶음 4개만 링크, 규격은 안내 글자
const index = () => GROUPS.map(([title, test], i) => {
	const sizes = [...new Set(LIST.filter(test).map(sizeKey))];
	return sizes.length ? `\t\t\t<a href="#g${i}" data-s="g${i}">${title}<small>${sizes.map(k => k.replace('x', '×')).join(', ')}</small></a>\n` : '';
}).join('');

const html = () => `<!DOCTYPE html>
<html lang="ko">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>K Car 배너 시안</title>
	<style>
		/* 1. 공통 */
		@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");

		* {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
		}

		html {
			scroll-behavior: smooth;
		}

		body {
			font-family: "Pretendard", sans-serif;
			-webkit-font-smoothing: antialiased;
			background: #ffffff;
			color: #17181A;
		}

		.wrap {
			display: grid;
			grid-template-columns: 248px 1fr;
			min-height: 100vh;
		}

		/* 2. 왼쪽 목차 */
		nav {
			position: sticky;
			top: 0;
			display: flex;
			flex-direction: column;
			height: 100vh;
			overflow: auto;
			padding: 36px 0 28px;
			background: #1F2024;
			color: #ECEDF0;
			scrollbar-width: none;
		}

		nav::-webkit-scrollbar {
			display: none;
		}

		nav .brand {
			display: flex;
			align-items: center;
			gap: 12px;
			padding: 0 36px 26px;
			border-bottom: 1px solid #2E2F35;
		}

		nav .brand img {
			display: block;
			height: 26px;
		}

		nav .brand span {
			padding-left: 12px;
			border-left: 1px solid #3A3B42;
			font-size: 13px;
			line-height: 1.3;
			letter-spacing: -0.2px;
			color: #8A8D96;
		}

		nav a {
			display: block;
			margin-top: 18px;
			padding: 6px 36px 6px 33px;
			border-left: 3px solid transparent;
			font-size: 15px;
			font-weight: 600;
			color: #D5D7DD;
			text-decoration: none;
			transition: color .15s, border-color .15s;
		}

		nav .brand+a {
			margin-top: 30px;
		}

		nav a small {
			display: block;
			margin-top: 4px;
			font-size: 12px;
			font-weight: 400;
			line-height: 1.5;
			color: #6D7079;
			font-variant-numeric: tabular-nums;
			word-break: keep-all;
		}

		nav a:hover,
		nav a.on {
			color: #fff;
		}

		nav a.on {
			border-left-color: #C3202F;
		}

		nav .foot {
			margin-top: auto;
			padding: 22px 36px 0;
			border-top: 1px solid #2E2F35;
			font-size: 12px;
			line-height: 1.6;
			color: #6D7079;
		}

		nav .foot p {
			margin: 0 0 8px;
			line-height: 1.6;
			word-break: keep-all;
		}

		nav .foot b {
			display: block;
			margin-top: 12px;
			font-weight: 600;
			color: #B5B8C0;
		}

		/* 3. 본문 */
		main {
			padding: 56px 72px 160px;
		}

		.group {
			scroll-margin-top: 40px;
		}

		.group+.group {
			margin-top: 96px;
		}

		.group h2 {
			display: flex;
			align-items: center;
			gap: 12px;
			margin-bottom: 12px;
			font-size: 18px;
			font-weight: 600;
			letter-spacing: -0.4px;
		}

		.group h2::after {
			content: "";
			flex: 1;
			height: 1px;
			background: #DDDEE2;
		}

		.size {
			display: flex;
			flex-wrap: wrap;
			gap: 32px 104px;
			padding: 36px 0 40px;
		}

		.size+.size {
			border-top: 1px solid #E6E7EA;
		}

		.dim {
			margin-bottom: 20px;
			font-size: 14px;
			color: #6D7079;
			font-variant-numeric: tabular-nums;
		}

		.dim b {
			font-weight: 600;
			color: #17181A;
		}

		.dim i {
			margin: 0 4px;
			font-style: normal;
			color: #C3202F;
		}

		.set {
			display: flex;
			flex-wrap: wrap;
			gap: 32px 40px;
			align-items: flex-start;
		}

		figure {
			display: inline-flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 10px;
		}

		figcaption {
			font-size: 12px;
			letter-spacing: -0.1px;
			color: #8A8D96;
		}

		iframe {
			display: block;
			border: 0;
			background: #fff;
			box-shadow: 0 0 0 1px rgba(23, 24, 26, .06), 0 14px 36px -20px rgba(23, 24, 26, .28);
		}

		@media (max-width: 900px) {
			.wrap {
				grid-template-columns: 1fr;
			}

			nav {
				position: static;
				height: auto;
			}

			main {
				padding: 24px 20px 80px;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			html {
				scroll-behavior: auto;
			}

			nav a {
				transition: none;
			}
		}
	</style>
</head>

<body>
	<div class="wrap">
		<nav>
			<div class="brand">
				<img src="https://img.mobon.net/newAd/img/kcar_logo_white.png" alt="K Car">
				<span>광고 배너 시안</span>
			</div>
${index()}			<div class="foot">
				<p>차량 사진과 가격은 예시입니다.</p>
				<p>상품 이미지는 비율이 제각각이라, 차량이 가장 잘 보이는 쪽으로 최대한 맞춘 비율(16:10)입니다.</p>
				<b>${SIZES}개 규격, ${LIST.length}종</b>
			</div>
		</nav>
		<main>
${rows()}
		</main>
	</div>

	<script>
		// 목차 현재 위치 표시
		const links = [...document.querySelectorAll('nav a')];
		const mark = () => {
			let cur = links[0];
			links.forEach(a => { const el = document.getElementById(a.dataset.s); if (el && el.getBoundingClientRect().top <= 120) cur = a; });
			if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = links[links.length - 1];
			links.forEach(a => a.classList.toggle('on', a === cur));
		};
		addEventListener('scroll', mark, { passive: true });
		mark();
	</script>
</body>

</html>
`;

fs.writeFileSync(path.join(ROOT, 'kar_banners_view.html'), html());
console.log('wrote kar_banners_view.html');
