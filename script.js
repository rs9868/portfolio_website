/* ==========================================================================
   RIYA SHARMA — GRAPHIC DESIGN PORTFOLIO & BEHANCE ARCHIVE
   Complete Behance-style multi-module project presentations + 38-work index
   ========================================================================== */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // FEATURED 8 PROJECTS WITH FULL BEHANCE MODULE GALLERIES
  // -------------------------------------------------------------------------
  const FEATURED_PROJECTS = [
    {
      id: 'khanna-gems',
      num: '001',
      title: 'Khanna Gems',
      subtitle: 'Gold-foil luxury jewelry identity & diamond-in-hands emblem',
      client: 'Khanna Gems Pvt. Ltd.',
      category: 'branding',
      tags: ['gemstone', 'Fashion', 'design'],
      fields: 'Graphic Design · Advertising',
      tools: 'Adobe Photoshop',
      published: 'February 2, 2025',
      year: '2025',
      role: 'Brand & Graphic Designer',
      layout: 'bento-card--wide',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/874870218284921.Y3JvcCwyNTU2LDIwMDAsMjIxLDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/218284921/Khanna-Gems',
      summary: 'A regal emerald-green and metallic gold foil identity featuring a custom diamond-in-hands emblem and classic serif wordmark.',
      overview: 'www.khannagems.com is the outcome of the natural growth process of Khanna Gems Private Limited, a benchmark of quality and complete disclosure in the Gem & Diamond industry since 1987. Gemstones and diamonds are certified via IGI-GTL (Gem & Jewellery Export Promotion Council, sponsored by the Ministry of Commerce & Industry, Govt. of India).',
      palette: ['#0F2E22', '#D4AF37', '#1C1D1B', '#F6F5F1'],
      modules: [
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/8e0383218284921.679f35bab6b01.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b71258218284921.679f37211bb96.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3a26bf218284921.679f37211b6b8.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/baf97a218284921.679f35b752f9c.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e5cabd218284921.679f35b7526c9.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/44ef05218284921.679f35b7df14d.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3f9a17218284921.679f35b7decdf.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5695c7218284921.679f35b87e6cf.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d3b87d218284921.679f35b87df9d.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0aca46218284921.679f35b91e8de.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/20ae59218284921.679f35b91efe5.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d81c6a218284921.679f35b9a73af.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/90fc97218284921.679f35b9a6de0.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d72263218284921.679f35ba44e32.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f8b9b0218284921.679f35ba448a6.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a6339e218284921.679f3721b76c5.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b6c917218284921.679f3721b6ef4.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cd0d4b218284921.679f372250e02.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ead480218284921.679f372251257.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e30454218284921.679f3723147d5.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/05afa4218284921.679f372314ef8.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b9c9a1218284921.679f3723cd5cb.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/67ed0b218284921.679f3723cd183.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e7c653218284921.679f3724955fd.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/daedab218284921.679f37249522b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e2af86218284921.679f372494de2.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/5a94ce218284921.679f3725248be.jpg'] }
      ]
    },
    {
      id: 'valentinos-bread',
      num: '002',
      title: "Valentino's Bread & More",
      subtitle: 'Where Every Bite Feels Like Love — Bakery branding & signage',
      client: "Valentino's Bread & More",
      category: 'signage',
      tags: ['Social media post', 'branding', 'Bakery'],
      fields: 'Graphic Design · Advertising',
      tools: 'Adobe Photoshop',
      published: 'July 19, 2025',
      year: '2025',
      role: 'Brand & Signage Designer',
      layout: 'bento-card--narrow',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/034a13230690295.Y3JvcCwzNjAwLDI4MTUsMCw4Mzc.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230690295/Valentinos-Bread-More',
      summary: 'Warm neighborhood bakery identity anchored by a blush-pink circular hanging storefront sign on a brushed gold bracket with bread & heart iconography.',
      overview: "Where Every Bite Feels Like Love. Welcome to Valentino's, your neighborhood bakery where passion meets perfection. From freshly baked breads to melt-in-your-mouth pastries and handcrafted cakes, every creation at Valentino’s is made with love, quality ingredients, and a sprinkle of magic.",
      palette: ['#E8B4B8', '#FFFFFF', '#C9A86A', '#2A2421'],
      modules: [
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/adf531230690295.687b4d5dd60b6.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e9a4ee230690295.687b4d5dd64d1.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3fec73230690295.687b4d5e831d8.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/390158230690295.687b4d5e826dd.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/dd1af6230690295.687b4d5e82b00.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1ee0d9230690295.687b4d5f178b8.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d4f57f230690295.687b4d5f1717f.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7d29fc230690295.687b4d5f99abc.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/30dc8c230690295.687b4d5f994ce.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/818f17230690295.687b4d5f9a36f.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/99cd5d230690295.687b4e3650782.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a614fe230690295.687b4e3650e26.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5c4e64230690295.687b4e36e5aae.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/bcc449230690295.687b4e36e5ec3.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d849d4230690295.687b4e36e555f.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ff3092230690295.687b4e378081f.png'] }
      ]
    },
    {
      id: 'abeer-fragrance',
      num: '003',
      title: 'ABEER Fragrance',
      subtitle: 'Oriental Eau de Parfum social campaign & art direction',
      client: 'ABEER Perfumes (UAE)',
      category: 'social',
      tags: ['Graphic Design', 'Social media post', 'branding'],
      fields: 'Graphic Design · Photography',
      tools: 'Adobe Photoshop',
      published: 'July 17, 2025',
      year: '2025',
      role: 'Graphic & Campaign Designer',
      layout: 'bento-card--full',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/9b0832230546464.Y3JvcCwxMDgwLDg0NCwwLDM0NA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230546464/ABEER',
      summary: 'Botanical product staging for an emerald-green faceted glass perfume bottle on a stone pedestal framed by white daisies and daylight sky.',
      overview: "A Unique Wholesale & Discount Fragrance Experience. Products price tiered the way you've always wanted! Explore Oriental Eau de Parfum, Oils, Incense & Air fresheners from brands across the UAE.",
      palette: ['#1E6B4B', '#D4AF37', '#C9DFEC', '#F7F7F5'],
      modules: [
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7985f3230546464.6879fb9e29df2.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/48b450230546464.6879fd5b17365.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a2d8e8230546464.6878b6d1a336d.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/61682b230546464.6878b6d1a2f68.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5b535b230546464.6879fd5c5a559.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5c37bf230546464.6878b6d24de13.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4c8c7c230546464.6879fd5d7288d.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c3b8cb230546464.6878b6d3012ac.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/da0f5d230546464.6878b6d30203c.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fbb8ac230546464.6878b6d301967.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/26c1ef230546464.6878b6d36ecd9.png'] }
      ]
    },
    {
      id: 'wellx-brothers',
      num: '004',
      title: 'Wellx Brothers',
      subtitle: 'Nutrition & FMCG packaging, onboarding & festival campaigns',
      client: 'Wellx Brothers',
      category: 'packaging',
      tags: ['Social media post', 'brand identity', 'Packaging'],
      fields: 'Graphic Design · Photography · Advertising',
      tools: 'Adobe Photoshop, Illustrator',
      published: 'July 18, 2025',
      year: '2025',
      role: 'Packaging & Brand Designer',
      layout: 'bento-card--narrow',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/facf91230627257.Y3JvcCw0NTgyLDM1ODMsMzk2LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230627257/Wellx-Brothers',
      summary: 'Tactile kraft-and-cream packaging, retail onboarding visuals, and festival campaigns for flavoured Peanut Butter (Rabdi & Mango) and FMCG lines.',
      overview: "Look no further if you're in the market for top-tier products! If you run a Nutrition/FMCG store, distribution network or serve as a super stockist, we've got you covered. Introducing our exquisite line-up featuring flavoured Peanut Butter like Rabdi and Mango.",
      palette: ['#E9E2D4', '#3B2E26', '#C8A878', '#FAF8F4'],
      modules: [
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/28c9c2230627257.687a0cbd807c5.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c2e6ef230627257.687a0cbd802f5.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/71d322230627257.687a0cbe1be69.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/660265230627257.687a0cbe1c457.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/457914230627257.687a0cbe1b813.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7826ff230627257.687a0cbebabeb.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7d323c230627257.687a0cbeba7b9.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5baa37230627257.687a0cbf5b9c2.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e1aef7230627257.687a0cbf5b3b2.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d77f9b230627257.687a0cbf5bd8d.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/489fbe230627257.687a0cbfe86e4.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/85e371230627257.687a0cbfe8aec.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/657602230627257.687a0cc076fe1.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/de6b17230627257.687a0cc0769ad.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6ef555230627257.687a0cc0763d2.jpg'] },
        { type: 'heading', text: 'WELCOME ONBOARD' },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e97bcb230627257.687a0cc12b648.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e6939e230627257.687a0cc12c030.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1184a7230627257.687a0cc12c967.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/231113230627257.687a0cc1c8ca4.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6c766e230627257.687a0cc1c91cb.jpg'] },
        { type: 'heading', text: 'FESTIVAL POST' },
        { type: 'images', cols: 4, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a9d38c230627257.687a0cc26fc27.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a99123230627257.687a0cc26f847.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/872994230627257.687a0cc26ee6e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/177472230627257.687a0cc26f41f.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/338229230627257.687a0cc33768e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bce62230627257.687a0cc337e9e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/180906230627257.687a0cc336fc7.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9b0264230627257.687a0cc3d4638.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/50fd4e230627257.687a0cc3d4dc2.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/93aaec230627257.687a0cc3d5531.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/88fbf1230627257.687a0cc4a48d7.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/88c4f3230627257.687a0cc4a4f9d.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8496c5230627257.687a0cc4a427d.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b8e8b8230627257.687a0cc56967e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fb14f1230627257.687a0cc56a1c7.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/756b46230627257.687a0cc569d93.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6bb163230627257.687a0cc5d3381.jpg'] }
      ]
    },
    {
      id: 'yatri-niwas',
      num: '005',
      title: 'YATRI NIWAS',
      subtitle: 'Hospitality monogram & matte black-and-gold storefront sign',
      client: 'Popular Hotels & Resorts (Yatri Niwas)',
      category: 'branding',
      tags: ['Social media post', 'brand identity', 'Advertising'],
      fields: 'Graphic Design · Advertising',
      tools: 'Adobe Photoshop',
      published: 'July 19, 2025',
      year: '2025',
      role: 'Brand Identity Designer',
      layout: 'bento-card--wide',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/e92ced230689837.Y3JvcCwzNjgyLDI4ODAsMTEwMiww.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230689837/YATRI-NIWAS',
      summary: 'Architectural matte black and brushed gold rounded-square signage featuring an interlocking geometric "YN" monogram for a hospitality venue.',
      overview: 'Equipped with premium amenities and luxurious accommodation, Popular Hotels & Resorts (Yatri Niwas) welcomes you to a homely abode.',
      palette: ['#141416', '#D4AF37', '#2E2B27', '#F6F5F1'],
      modules: [
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f118e2230689837.687b4ad2970eb.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/707eef230689837.687b4ad296cd7.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/91be1b230689837.687b4ad31cea6.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/415d7a230689837.687b4ad31d463.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/358cf6230689837.687b4ad384b64.png'] }
      ]
    },
    {
      id: 'breaking-bad-cocktail',
      num: '006',
      title: 'Breaking Bad',
      subtitle: 'Moody beverage campaign — "Where taste meets REFRESHMENT"',
      client: 'Hospitality & Beverage Concept',
      category: 'social',
      tags: ['Social media post', 'Product Design', 'Photoshop'],
      fields: 'Graphic Design · Product Design · Architecture',
      tools: 'Adobe Photoshop',
      published: 'November 12, 2024',
      year: '2024',
      role: 'Graphic Designer',
      layout: 'bento-card--full',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/0d6157212327989.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg',
      behanceUrl: 'https://www.behance.net/gallery/212327989/Breaking-Bad',
      summary: 'Atmospheric dark-studio social media series highlighting signature cocktails, moody nightlife energy, and crisp product clarity.',
      overview: 'Complete beverage and hospitality social media campaign exploring moody lighting, glass specular highlights, and bold contrasting typography.',
      palette: ['#121014', '#E84A7F', '#F6F5F1', '#2E6B4E'],
      modules: [
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4759ce212327989.679f2d2668ddd.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7d4187212327989.674065b0ab30a.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8fd0ae212327989.674066b1d628b.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a811a8212327989.674065cc573b2.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7ca0e5212327989.6733460fe0c44.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/576312212327989.67383ac1a47c3.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/46f085212327989.673346106e54d.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/737578212327989.673346106ddc7.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e8e769212327989.673346112d76b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2730e7212327989.673346112d09d.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7cec19212327989.67383ac24bf69.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d136b2212327989.67383ac24c3cf.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7bbb58212327989.673dafce55f9e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a02799212327989.673dafce56717.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a0eb92212327989.673dafcedc74e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1dbac5212327989.673dafcedc0a8.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7faa4f212327989.673dafcf7f458.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/701128212327989.673dafcf7eedd.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8d9e1f212327989.673dafd035b6d.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a7d5cc212327989.673dafd03637f.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/54ec5f212327989.67334611bbb39.jpg'] }
      ]
    },
    {
      id: 'goyal-sons-shop-max',
      num: '007',
      title: 'Goyal Sons Shop Max',
      subtitle: 'Social Media · Website Banner · YouTube Banner · Festival Posts',
      client: 'Goyal Sons Fashion',
      category: 'social',
      tags: ['Fashion', 'Advertising', 'Brand Identity'],
      fields: 'Graphic Design · Fashion · Advertising',
      tools: 'Adobe Photoshop',
      published: 'October 26, 2023',
      year: '2023',
      role: 'Graphic & Social Media Designer',
      layout: 'bento-card--wide',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/4126d2183135053.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg',
      behanceUrl: 'https://www.behance.net/gallery/183135053/goyal-sons-shop-max',
      summary: 'Multi-format retail fashion campaign covering Social Media Posts, Reels, Website & YouTube Banners, and Festival Campaigns.',
      overview: "GOYALSONS Is All About Fashion & Brand — a complete store for Clothing, Footwear, Saree, Suit, Homeshop, Babyshop, and Travelgear.",
      palette: ['#D96B43', '#19191B', '#F5EFE6', '#C8A85E'],
      modules: [
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bf8ad8183135053.653a1d7994ca6.png'] },
        { type: 'heading', text: 'SOCIAL MEDIA POSTS' },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6c330b183135053.653a1d7106a67.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5c412e183135053.653a1d7108722.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/32c95d183135053.653a1d7107b1c.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c44ba0183135053.653a1d71979d6.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/900910183135053.653a1d7196e1b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e8cc93183135053.653a1d71963f6.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bc387183135053.653a1d72411ca.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/90b317183135053.653a1d724068f.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/44af02183135053.653a1d7300de3.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/81a931183135053.653a1d72f41d9.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7add83183135053.65be079a7ed65.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c28439183135053.65be079a7fa77.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cebb2e183135053.65be079ae3fd9.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d6cd8f183135053.65be079ae555b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/27f222183135053.65be079ae496b.jpg'] },
        { type: 'heading', text: 'SOCIAL MEDIA REELS' },
        { type: 'videos', items: [
          'https://www-ccv.adobe.io/v1/player/ccv/Sruj4Ljq-oY/embed?api_key=behance1&bgcolor=%23191919',
          'https://www-ccv.adobe.io/v1/player/ccv/G796rTMvCjX/embed?api_key=behance1&bgcolor=%23191919',
          'https://www-ccv.adobe.io/v1/player/ccv/7bNrMFfekR5/embed?api_key=behance1&bgcolor=%23191919'
        ] },
        { type: 'heading', text: 'INDEPENDENCE & SEASONAL CAMPAIGNS' },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d0ee93183135053.653a1d76a62c2.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/de81ad183135053.653a1d76a9a18.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/33049b183135053.653a1d76a7e48.jpg'] },
        { type: 'images', cols: 2, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a5d208183135053.653a1d77cd06e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5e355d183135053.653a1d77cb38c.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/74ec35183135053.653a1d787fc50.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4a0a28183135053.653a1d7916b88.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08194c183135053.653a1d7917a9a.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/85bef9183135053.653a1d7915bc7.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/562baf183135053.65781e2ea238a.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/aa289d183135053.65781e2ea3248.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0aa6e2183135053.65781e2ea12b0.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/767800183135053.65781e2f3139c.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/31b60c183135053.65781e2f2f771.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/04405c183135053.65781e2f305c8.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b8e6af183135053.65781e2fe0a85.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/093eb4183135053.65781e2fdf330.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a8b570183135053.65781e2fdfcd4.jpg'] },
        { type: 'images', cols: 4, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/df4c8a183135053.6605534080809.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6a4e77183135053.6605534081315.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/680128183135053.660553407fa28.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e211a6183135053.660553407ea14.jpg'] },
        { type: 'images', cols: 4, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9244e5183135053.66055341ac49f.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/82f4b7183135053.66055341ad7e9.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cae840183135053.66055341aea7b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3907c1183135053.66055341afc02.jpg'] },
        { type: 'images', cols: 3, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/04bea0183135053.662b5ec47649e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2db097183135053.662b5ec476b43.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/70c20b183135053.662b5ec47719b.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/14098e183135053.653a1d7993f4d.jpg'] }
      ]
    },
    {
      id: 'handle-packaging',
      num: '008',
      title: 'Handle',
      subtitle: 'Instant-delivery app packaging, social posts & festival reels',
      client: 'Handle App',
      category: 'packaging',
      tags: ['Packaging', 'Social Media', 'Reels'],
      fields: 'Graphic Design · Product Design · Advertising',
      tools: 'Adobe Photoshop',
      published: 'October 13, 2023',
      year: '2023',
      role: 'Brand & Campaign Designer',
      layout: 'bento-card--narrow',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/214483182183659.Y3JvcCw0MjgzLDMzNTAsMCw0NTU.jpg',
      behanceUrl: 'https://www.behance.net/gallery/182183659/Handle',
      summary: 'Cohesive kraft & cream fast-food packaging suite, social media posts, reels, and festival campaigns for instant doorstep delivery.',
      overview: 'Handle is an app-based online platform allowing users to order Grocery, Food, and Fashion items nearby and get them delivered to their doorstep instantly.',
      palette: ['#E6D7C3', '#121214', '#D63F2E', '#FAF8F4'],
      modules: [
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/896a47182183659.6528f1aebef1a.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c23461182183659.6528f1aec0a24.jpg'] },
        { type: 'heading', text: 'SOCIAL MEDIA POSTS' },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/24fd90182183659.6528f1aec2a0a.jpg'] },
        { type: 'images', cols: 4, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c53262182183659.6528f1a89aa6b.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/55c75c182183659.6528f1a89d5f9.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/0b7e89182183659.6528f1a89c8a5.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c8dd6b182183659.6528f1a89b9a1.jpg'] },
        { type: 'images', cols: 4, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/236637182183659.6528f1aaab9e8.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/047fc2182183659.6528f1aaac58e.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/78987b182183659.6528f1aaadacf.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9dbd8a182183659.6528f1aaad076.jpg'] },
        { type: 'heading', text: 'SOCIAL MEDIA REELS' },
        { type: 'videos', items: [
          'https://www-ccv.adobe.io/v1/player/ccv/J4oZiTNFIhD/embed?api_key=behance1&bgcolor=%23191919',
          'https://www-ccv.adobe.io/v1/player/ccv/Ix75CsIXkeX/embed?api_key=behance1&bgcolor=%23191919',
          'https://www-ccv.adobe.io/v1/player/ccv/QMiQRaLytaF/embed?api_key=behance1&bgcolor=%23191919',
          'https://www-ccv.adobe.io/v1/player/ccv/-_ewKh6hQeu/embed?api_key=behance1&bgcolor=%23191919'
        ] },
        { type: 'heading', text: 'FESTIVALS POSTS' },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/8401aa182183659.6528f1aec37d8.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/116b3a182183659.6528f1aec1887.jpg'] },
        { type: 'images', cols: 1, items: ['https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/89a90e182183659.6528f1aebfcba.jpg'] }
      ]
    }
  ];

  // -------------------------------------------------------------------------
  // FULL 38 BEHANCE PROJECTS ARCHIVE
  // -------------------------------------------------------------------------
  const ALL_BEHANCE_PROJECTS = [
    ...FEATURED_PROJECTS,
    {
      id: 'podcast-youtube-thumbnail',
      num: '009',
      title: 'PODCAST YOUTUBE THUMBNAIL',
      client: 'Digital Media / Fashion',
      category: 'social',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/cae61c232030855.Y3JvcCwzMTk2LDI0OTksNDAzLDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/232030855/PODCAST-YOUTUBE-THUMBNAIL',
      summary: 'Dark brick backdrop with glowing cyan neon microphone, soundwaves, and pink neon "PODCAST" typography (Adobe Photoshop).'
    },
    {
      id: 'manglam-developers',
      num: '010',
      title: 'Manglam Developers',
      client: 'Real Estate & Interiors',
      category: 'branding',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/725644230689435.Y3JvcCwxNzA2LDEzMzUsMTQ3LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230689435/Manglam-Developers',
      summary: 'Clean architectural studio desk presentation with monitor branding and wood/laminate material swatch samples.'
    },
    {
      id: 'green-wood',
      num: '011',
      title: 'Green Wood',
      client: 'Hotel Greenwood',
      category: 'signage',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/c34f5f230688785.Y3JvcCwzNTc0LDI3OTYsMjkxLDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230688785/Green-Wood',
      summary: 'Forest-green oval hanging sign on wrought-iron bracket against patterned brick reading "HOTEL GREENWOOD".'
    },
    {
      id: 'divine-nutrition',
      num: '012',
      title: 'Divine Nutrition',
      client: 'U.S.A. Divine Nutrition',
      category: 'packaging',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/8e8d66230688287.Y3JvcCw0NzYxLDM3MjQsMTc2LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230688287/Divine-Nutrition',
      summary: 'Matte black protein shaker product branding in a gym environment featuring crisp white typography.'
    },
    {
      id: 'avani-fast-food',
      num: '013',
      title: 'Avani Fast Food',
      client: 'Avani Fast Food',
      category: 'social',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/10d7e6230627849.Y3JvcCw5MjUsNzIzLDc1LDUxMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230627849/Avani-Fast-Food',
      summary: 'Deep crimson fiery advertising post spotlighting plated Pav Bhaji with bold display lettering.'
    },
    {
      id: 'tom-darin',
      num: '014',
      title: 'Tom & Darin',
      client: 'tomanddarin.com',
      category: 'social',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/ce46bd230545906.Y3JvcCwxMDgwLDg0NCwwLDUwMg.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230545906/Tom-Darin',
      summary: 'Matte black faceted fragrance bottle with pink cap, white rose mark, and "HI FASHION / TD" art direction on moss.'
    },
    {
      id: 'english-origin',
      num: '015',
      title: 'English Origin',
      client: 'englishorigin.in',
      category: 'social',
      year: '2025',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/558b71230545252.Y3JvcCwxMDgwLDg0NCwwLDUwMg.jpg',
      behanceUrl: 'https://www.behance.net/gallery/230545252/English-Origin',
      summary: 'Black and gold luxury perfume bottle "ENGLISH ORIGIN — Arkle" framed by dark wood and atmospheric smoke.'
    },
    {
      id: 'shubh-ratan',
      num: '016',
      title: 'Shubh Ratan',
      client: 'Shubh Ratan Banquet',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/b51dc0212108367.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg',
      behanceUrl: 'https://www.behance.net/gallery/212108367/Shubh-Ratan',
      summary: 'Grand purple-and-pink wedding venue advertising visual: "Where Every Celebration Finds Its Perfect SPACE".'
    },
    {
      id: 'grab-n-go',
      num: '017',
      title: 'Grab n Go',
      client: "Bombay Grab 'N' Go",
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/a3cf21211953463.Y3JvcCwxNzA0LDEzMzMsMTQ3LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/211953463/Grab-n-Go',
      summary: "Dark slate flat-lay with tacos, fries, and a red-and-navy badge identity for Bombay Grab 'N' Go."
    },
    {
      id: 'baghban-babosa',
      num: '018',
      title: 'Baghban Babosa',
      client: 'Baghban Babosa',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/5d46ac206200951.Y3JvcCwxNDMzLDExMjEsMjgzLDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/206200951/Baghban-Babosa',
      summary: 'Airy cloud-and-sky bedding advertising visual for Baghban Babosa.'
    },
    {
      id: 'arysa-silver',
      num: '019',
      title: 'Arysa Silver',
      client: 'Arysa Silver',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/acb8c5206107075.Y3JvcCwxMjAwLDkzOCwwLDIwNA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/206107075/Arysa-Silver',
      summary: 'Dark-ground jewelry campaign highlighting a silver & blue gemstone necklace: "Reflecting Smiles in Silver Styles".'
    },
    {
      id: 'cornwall-animal-hospital',
      num: '020',
      title: 'Cornwall Animal Hospital',
      client: 'Cornwall Animal Hospital',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/c9bccd205425461.Y3JvcCw2ODE5LDUzMzQsNTkwLDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/205425461/Cornwall-Animal-Hospital',
      summary: 'Engraved silver bone-shaped pet ID tag featuring a custom dog/cat silhouette mark.'
    },
    {
      id: 'usma-skin-clinic',
      num: '021',
      title: 'usma skin clinic',
      client: 'Usma Skin Clinic',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/36b0d7203098197.Y3JvcCwxMDgwLDg0NCwwLDI1MQ.jpg',
      behanceUrl: 'https://www.behance.net/gallery/203098197/usma-skin-clinic',
      summary: 'Soft cream healthcare & skincare social banner with circular skin-zone callouts and "GLOW" typography.'
    },
    {
      id: 'angithi-chef',
      num: '022',
      title: 'Angithi Chef',
      client: 'Angithi Chef by Russmunch',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/d99712202613309.Y3JvcCwyMDAxLDE1NjUsMCwyMTc.jpg',
      behanceUrl: 'https://www.behance.net/gallery/202613309/Angithi-Chef',
      summary: 'Warm cream-and-orange food delivery promotional graphic for Punjabi Masala Chaap.'
    },
    {
      id: 'pragati-furniture',
      num: '023',
      title: 'pragati furniture',
      client: 'Pragati Furniture Mall',
      category: 'signage',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/2f049c202611037.Y3JvcCwxMTgxLDkyMywyMjgsMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/202611037/pragati-furniture',
      summary: 'Contemporary living room interior mockup with framed wall branding for Pragati Furniture Mall.'
    },
    {
      id: 'dhaba-box',
      num: '024',
      title: 'Dhaba box',
      client: 'Dhaba Box',
      category: 'social',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/d3e584202610565.Y3JvcCwxMDgwLDg0NCwwLDI1MQ.jpg',
      behanceUrl: 'https://www.behance.net/gallery/202610565/Dhaba-box',
      summary: 'Warm dark-toned restaurant social visual: "Ghar ki yaadon ka swaad, Ab Din Raat".'
    },
    {
      id: 'vimpix',
      num: '025',
      title: 'vimpix',
      client: 'Vimpix LAM',
      category: 'signage',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/b0ff5e197542499.Y3JvcCwzNDA4LDI2NjYsMjk1LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/197542499/vimpix',
      summary: 'Crisp 3D wall signage presentation featuring yellow-and-black "Vimpix LAM" mark.'
    },
    {
      id: 'ar-plaza',
      num: '026',
      title: 'AR Plaza',
      client: 'AR Plaza',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/8770b9197162251.Y3JvcCwyNjE4LDIwNDgsMTk0LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/197162251/AR-Plaza',
      summary: 'Matte black and metallic gold foil card mockup featuring circular geometric "AR PLAZA" monogram.'
    },
    {
      id: 'oberoi-wood-industries',
      num: '027',
      title: 'Oberoi Wood Industries',
      client: 'Oberoi Wood Industries',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/6295f6196970025.Y3JvcCwyMTMxLDE2NjcsMTg0LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/196970025/Oberoi-Wood-Industries',
      summary: 'Textured uncoated stationery mockup with isometric cube logo and oval "UNITED" seal.'
    },
    {
      id: 'star-laminates',
      num: '028',
      title: 'Star Laminates',
      client: 'Star Laminates',
      category: 'signage',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/126cff195573233.Y3JvcCw0MjY3LDMzMzcsMCw0NjQ.jpg',
      behanceUrl: 'https://www.behance.net/gallery/195573233/Star-Laminates',
      summary: 'Circular black-framed wall sign on white subway tile featuring red-and-yellow star emblem.'
    },
    {
      id: 'the-karaoke-store',
      num: '029',
      title: 'The Karaoke Store',
      client: 'Takara',
      category: 'signage',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/6d3293195569931.Y3JvcCw4MzMzLDY1MTcsMCw5MDc.jpg',
      behanceUrl: 'https://www.behance.net/gallery/195569931/The-Karaoke-Store',
      summary: 'Dark brick backdrop with circular black and copper-rimmed storefront sign reading "TAKARA".'
    },
    {
      id: 'top-tree',
      num: '030',
      title: 'TOP TREE',
      client: 'Top Tree Ply',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/d2c743195245749.Y3JvcCwyMTYzLDE2OTIsNDE3LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/195245749/TOP-TREE',
      summary: 'Forest-green fabric banner mockup with metallic gold "TOP TREE PLY" logo and Hindi tagline.'
    },
    {
      id: 'globe-panel-industries',
      num: '031',
      title: 'Globe Panel Industries',
      client: 'Globe Panel Industries',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/7520da195111709.Y3JvcCwzMzAwLDI1ODEsMCw1Nw.jpg',
      behanceUrl: 'https://www.behance.net/gallery/195111709/Globe-Panel-Industries',
      summary: 'Isometric grid of crisp white business cards featuring a red circular "GL" emblem.'
    },
    {
      id: 'pico-di-gallo',
      num: '032',
      title: 'Pico di gallo',
      client: 'Pico de Gallo Mexi-Grill',
      category: 'packaging',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/54d982189364979.Y3JvcCwxMzEzLDEwMjcsNDIsMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/189364979/Pico-di-gallo',
      summary: 'White paper takeout bag with custom red character illustration and circular restaurant stamp.'
    },
    {
      id: 'deeva',
      num: '033',
      title: 'Deeva',
      client: 'Deeva',
      category: 'branding',
      year: '2024',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/38a981186576005.Y3JvcCwxMzMzLDEwNDMsMzMsMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/186576005/Deeva',
      summary: 'Matte black circular wall sign featuring an ornate gold peacock-feather "D" and serif wordmark.'
    },
    {
      id: 'my-choice-bakery',
      num: '034',
      title: 'my choice bakery',
      client: 'My Choice Bakery',
      category: 'branding',
      year: '2023',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/2abb83183232481.Y3JvcCw1NzI3LDQ0ODAsNDk2LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/183232481/my-choice-bakery',
      summary: 'Rounded-corner stationery and identity card featuring brown bakery wordmark and chef hat emblem.'
    },
    {
      id: 'bharat-overseas',
      num: '035',
      title: 'Bharat Overseas',
      client: 'Bharat Overseas Ind.',
      category: 'branding',
      year: '2023',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/3fc530182529329.Y3JvcCwzMDAwLDIzNDYsMCwzMjY.jpg',
      behanceUrl: 'https://www.behance.net/gallery/182529329/Bharat-Overseas',
      summary: 'Textured white identity presentation: "Redefining Tradition Since 1980" with red-and-black wave emblem.'
    },
    {
      id: 'u-foam-by-fiesta',
      num: '036',
      title: 'U Foam by Fiesta',
      client: 'Fiesta',
      category: 'packaging',
      year: '2023',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/c2e2a9182116751.Y3JvcCwzMDY4LDI0MDAsNjgsMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/182116751/U-Foam-by-Fiesta',
      summary: 'Clean 3D box & product card mockup for U FOAM Soft Technology.'
    },
    {
      id: 'colour-diva',
      num: '037',
      title: 'colour diva',
      client: 'Colour Diva Cosmetics',
      category: 'social',
      year: '2023',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/74d1ec182110545.Y3JvcCwxMDIyLDgwMCw2MTcsMA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/182110545/colour-diva',
      summary: 'Pastel pink cosmetic flat-lay campaign with burgundy serif-italic "ELEVATE your Glam" typography.'
    },
    {
      id: 'delicious-delicacies',
      num: '038',
      title: 'Delicious & Delicacies',
      client: 'Delicious & Delicacies',
      category: 'packaging',
      year: '2023',
      image: 'https://mir-s3-cdn-cf.behance.net/projects/404/bfb5ef182041137.Y3JvcCwyNzI3LDIxMzMsMjM2LDA.jpg',
      behanceUrl: 'https://www.behance.net/gallery/182041137/Delicious-Delicacies',
      summary: 'Luxury dark polka-dot chocolate gift box with gold-swirled truffles and square gold-trimmed label.'
    }
  ];

  const SERVICES = [
    {
      num: '[01]',
      title: 'Brand Identity & Logo Marks',
      description: 'Bespoke logos, geometric monograms, metallic foil marks, and cohesive identity systems built for jewelry, hospitality, real estate, and emerging consumer brands.',
      deliverables: ['Logo & Monogram Systems', 'Foil & Emboss Mockups', 'Stationery & Business Cards', 'Brand Guidelines'],
      thumbs: [
        'https://mir-s3-cdn-cf.behance.net/projects/404/874870218284921.Y3JvcCwyNTU2LDIwMDAsMjIxLDA.jpg',
        'https://mir-s3-cdn-cf.behance.net/projects/404/e92ced230689837.Y3JvcCwzNjgyLDI4ODAsMTEwMiww.jpg'
      ]
    },
    {
      num: '[02]',
      title: 'Packaging & Product Branding',
      description: 'Shelf-ready cartons, kraft takeout suites, luxury chocolate gift boxes, and fitness product branding presented through realistic tactile mockups.',
      deliverables: ['Box & Carton Design', 'Takeout & Bag Systems', 'Label Architecture', '3D Product Mockups'],
      thumbs: [
        'https://mir-s3-cdn-cf.behance.net/projects/404/facf91230627257.Y3JvcCw0NTgyLDM1ODMsMzk2LDA.jpg',
        'https://mir-s3-cdn-cf.behance.net/projects/404/214483182183659.Y3JvcCw0MjgzLDMzNTAsMCw0NTU.jpg'
      ]
    },
    {
      num: '[03]',
      title: 'Signage & Storefront Mockups',
      description: 'Architectural street-facing bracket signs, 3D wall lettering, and interior brand installations visualized in real-world environments before fabrication.',
      deliverables: ['Hanging Storefront Signs', '3D Wall Lettering', 'Interior Mall Signage', 'Hospitality Wayfinding'],
      thumbs: [
        'https://mir-s3-cdn-cf.behance.net/projects/404/034a13230690295.Y3JvcCwzNjAwLDI4MTUsMCw4Mzc.jpg',
        'https://mir-s3-cdn-cf.behance.net/projects/404/c34f5f230688785.Y3JvcCwzNTc0LDI3OTYsMjkxLDA.jpg'
      ]
    },
    {
      num: '[04]',
      title: 'Social Media & Ad Campaigns',
      description: 'High-impact Photoshop compositing, fragrance & cosmetic key visuals, food-delivery banners, festival posts, and YouTube podcast thumbnails engineered to convert attention.',
      deliverables: ['Instagram & Ad Posts', 'Product Photo Compositing', 'YouTube & Web Banners', 'Festival Campaigns'],
      thumbs: [
        'https://mir-s3-cdn-cf.behance.net/projects/404/9b0832230546464.Y3JvcCwxMDgwLDg0NCwwLDM0NA.jpg',
        'https://mir-s3-cdn-cf.behance.net/projects/404/0d6157212327989.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg'
      ]
    }
  ];

  const PERSPECTIVES = [
    {
      quote: '“Every brand deserves a visual signature that holds its own—whether stamped in gold foil on velvet, printed on a bakery carton, or glowing in a social feed.”',
      initials: 'RS',
      name: 'RIYA SHARMA',
      role: 'GRAPHIC DESIGNER — NEW DELHI, INDIA'
    },
    {
      quote: '“Across 38+ Behance projects—from luxury fragrances and jewelry houses to neighborhood bakeries and laminate brands—clarity and visual distinction come first.”',
      initials: '04',
      name: '4 YEARS IN PRACTICE',
      role: 'BRANDING · PACKAGING · CAMPAIGNS'
    },
    {
      quote: '“Good graphic design bridges imagination and reality: testing every mark on real packaging, real brick walls, and real screens before it ships.”',
      initials: 'PS',
      name: 'ADOBE PHOTOSHOP & MOCKUP CRAFT',
      role: 'AVAILABLE FOR FREELANCE COMMISSIONS'
    }
  ];

  const FAQS = [
    {
      q: 'What graphic design services do you offer?',
      a: 'I specialize in Brand Identity & Logo Systems, Packaging & Product Branding, Storefront & Wall Signage Mockups, and Social Media / Advertising Campaigns (including Instagram posts, YouTube thumbnails, website banners, and product compositing).'
    },
    {
      q: 'Where can I see your full body of work?',
      a: 'Click any featured project to view its full multi-image Behance presentation right here on the site, or switch to FULL INDEX (38) to browse all 38 published projects linked to behance.net/riyasharma134.'
    },
    {
      q: 'What industries have you designed for?',
      a: 'Over 4 years of practice I have created identities, packaging, and campaigns for jewelry houses (Khanna Gems), bakeries & F&B (Valentino’s, Wellx Brothers, Handle), fragrances (ABEER, Tom & Darin, English Origin), hospitality (Yatri Niwas, Hotel Greenwood), fashion retail (Goyal Sons), and manufacturing (Vimpix, Star Laminates, Globe Panel).'
    },
    {
      q: 'Are you available for freelance or remote projects?',
      a: 'Yes! I am based in New Delhi, India (GMT+5:30) and am currently available for freelance brand identity, packaging, and social media design commissions worldwide.'
    },
    {
      q: 'How can I reach you to start a project?',
      a: 'You can send a brief using the inquiry form below or email me directly at rs9868502821@gmail.com. I typically respond within 24–48 hours.'
    }
  ];

  // -------------------------------------------------------------------------
  // STATE
  // -------------------------------------------------------------------------
  let activeLepIndex = 0;
  let activeFilter = 'all';
  let activeView = 'grid';
  let serviceMode = 'visuals';
  let activePerspective = 0;
  let lightboxImages = [];
  let lightboxIndex = 0;

  // -------------------------------------------------------------------------
  // PRELOADER
  // -------------------------------------------------------------------------
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const bar = document.getElementById('preloader-bar');
    const pct = document.getElementById('preloader-pct');
    if (!preloader) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      preloader.classList.add('is-done');
      return;
    }

    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 18) + 12);
      if (bar) bar.style.setProperty('--progress', progress / 100);
      if (pct) pct.textContent = String(progress).padStart(2, '0') + '%';
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => preloader.classList.add('is-done'), 220);
      }
    }, 60);
  }

  // -------------------------------------------------------------------------
  // HEADER SCROLL & MENU OVERLAY
  // -------------------------------------------------------------------------
  function initHeaderAndMenu() {
    const header = document.getElementById('header');
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const overlay = document.getElementById('menu-overlay');
    const overlayLinks = overlay.querySelectorAll('a[href^="#"]');

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const openMenu = () => {
      overlay.hidden = false;
      requestAnimationFrame(() => overlay.classList.add('is-open'));
      menuOpen.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    };

    const closeMenu = () => {
      overlay.classList.remove('is-open');
      menuOpen.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      setTimeout(() => { overlay.hidden = true; }, 520);
    };

    menuOpen.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    overlayLinks.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeMenu();
    });
  }

  // -------------------------------------------------------------------------
  // LIVE IST CLOCK
  // -------------------------------------------------------------------------
  function initClock() {
    const els = document.querySelectorAll('[data-clock]');
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(now);
        els.forEach((el) => {
          el.textContent = `${formatted} IST · New Delhi, IN`;
        });
      } catch {
        els.forEach((el) => { el.textContent = 'GMT+5:30 · New Delhi, IN'; });
      }
    };
    update();
    setInterval(update, 30000);
  }

  // -------------------------------------------------------------------------
  // HERO INTERACTIVE SPECIMEN DECK
  // -------------------------------------------------------------------------
  function initHeroDeck() {
    const deck = document.getElementById('hero-deck');
    const plateCounter = document.getElementById('hero-plate-counter');
    const plateTitle = document.getElementById('hero-plate-title');
    const plateMeta = document.getElementById('hero-plate-meta');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const openBtn = document.getElementById('hero-open-plate');
    if (!deck) return;

    const featured = FEATURED_PROJECTS.slice(0, 5);
    let activePlate = 0;

    deck.innerHTML = featured.map((p, i) => `
      <div class="deck-card" data-index="${i}" data-project-id="${p.id}" role="button" tabindex="0" aria-label="Specimen plate ${i + 1}: ${p.title}">
        <img src="${p.image}" alt="${p.title} — ${p.subtitle}">
        <div class="deck-card__label">
          <span>${p.title}</span>
          <span>${p.year}</span>
        </div>
      </div>
    `).join('');

    const cards = Array.from(deck.querySelectorAll('.deck-card'));

    function renderDeck() {
      const len = featured.length;
      cards.forEach((card, i) => {
        let diff = i - activePlate;
        if (diff > len / 2) diff -= len;
        if (diff < -len / 2) diff += len;
        card.dataset.offset = String(diff);
      });

      const current = featured[activePlate];
      if (plateCounter) plateCounter.textContent = `PLATE 0${activePlate + 1} / 0${len}`;
      if (plateTitle) plateTitle.textContent = current.title;
      if (plateMeta) plateMeta.textContent = `${current.category.toUpperCase()} · ${current.year}`;
    }

    cards.forEach((card, i) => {
      const handleSelect = () => {
        if (i !== activePlate) {
          activePlate = i;
          renderDeck();
        } else {
          openCaseModal(card.dataset.projectId);
        }
      };
      card.addEventListener('click', handleSelect);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect();
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activePlate = (activePlate - 1 + featured.length) % featured.length;
        renderDeck();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activePlate = (activePlate + 1) % featured.length;
        renderDeck();
      });
    }
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        openCaseModal(featured[activePlate].id);
      });
    }

    const hero = document.querySelector('.hero');
    if (hero && window.matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX / rect.width - 0.5) * 12;
        const y = (e.clientY / rect.height - 0.5) * 8;
        deck.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }, { passive: true });
    }

    renderDeck();
  }

  // -------------------------------------------------------------------------
  // SCROLL-SCRUBBED MANIFESTO
  // -------------------------------------------------------------------------
  function initManifesto() {
    const el = document.getElementById('manifesto-text');
    if (!el) return;

    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="manifesto__word">${w}</span>`).join(' ');
    const spans = Array.from(el.querySelectorAll('.manifesto__word'));

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const litCount = Math.round(progress * spans.length);
      spans.forEach((span, idx) => {
        span.classList.toggle('is-lit', idx < litCount);
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // -------------------------------------------------------------------------
  // INTERACTIVE 3D LEPORELLO ACCORDION BOOK
  // -------------------------------------------------------------------------
  function initLeporello() {
    const track = document.getElementById('leporello-track');
    const stage = document.getElementById('leporello-stage');
    const prevBtn = document.getElementById('lep-prev');
    const nextBtn = document.getElementById('lep-next');
    const counter = document.getElementById('leporello-counter');
    const activeMeta = document.getElementById('leporello-active-meta');
    const zigzagDot = document.getElementById('zigzag-dot');
    if (!track || !stage) return;

    const lepItems = FEATURED_PROJECTS.slice(0, 6);

    track.innerHTML = lepItems.map((p, i) => `
      <article class="lep-panel ${i % 2 === 0 ? 'lep-panel--light' : 'lep-panel--dark'}" data-idx="${i}" data-project-id="${p.id}">
        <div class="lep-panel__head">
          <span>PANEL ${String(i + 1).padStart(2, '0')}</span>
          <span>${p.category.toUpperCase()}</span>
        </div>
        <div class="lep-panel__media">
          <img src="${p.image}" alt="${p.title} visual specimen">
        </div>
        <div class="lep-panel__body">
          <h3 class="lep-panel__title">${p.title}</h3>
          <p class="lep-panel__desc">${p.summary}</p>
        </div>
        <div class="lep-panel__foot">
          <span>${p.year}</span>
          <button class="lep-panel__open" data-open="${p.id}" type="button">VIEW GALLERY ↗</button>
        </div>
      </article>
    `).join('');

    const panels = Array.from(track.querySelectorAll('.lep-panel'));

    const zigzagPoints = [
      [4, 18], [20, 6], [36, 18], [52, 6], [68, 18], [84, 6]
    ];

    function renderFold() {
      const panelWidth = panels[0].getBoundingClientRect().width;
      const totalWidth = panelWidth * panels.length;
      const centerOffset = (totalWidth / 2) - (panelWidth * activeLepIndex) - (panelWidth / 2);
      track.style.transform = `translateX(${centerOffset}px)`;

      panels.forEach((panel, i) => {
        const diff = i - activeLepIndex;
        if (diff === 0) panel.dataset.fold = 'center';
        else if (diff === -1) panel.dataset.fold = 'left';
        else if (diff === 1) panel.dataset.fold = 'right';
        else panel.dataset.fold = 'far';
      });

      const current = lepItems[activeLepIndex];
      counter.textContent = `${String(activeLepIndex + 1).padStart(2, '0')} / ${String(lepItems.length).padStart(2, '0')}`;
      activeMeta.textContent = `${current.title.toUpperCase()} — ${current.year}`;
      prevBtn.disabled = activeLepIndex === 0;
      nextBtn.disabled = activeLepIndex === lepItems.length - 1;

      if (zigzagDot && zigzagPoints[activeLepIndex]) {
        zigzagDot.setAttribute('cx', zigzagPoints[activeLepIndex][0]);
        zigzagDot.setAttribute('cy', zigzagPoints[activeLepIndex][1]);
      }
    }

    prevBtn.addEventListener('click', () => {
      if (activeLepIndex > 0) { activeLepIndex--; renderFold(); }
    });
    nextBtn.addEventListener('click', () => {
      if (activeLepIndex < lepItems.length - 1) { activeLepIndex++; renderFold(); }
    });

    panels.forEach((panel, i) => {
      panel.addEventListener('click', (e) => {
        if (e.target.closest('[data-open]')) {
          openCaseModal(panel.dataset.projectId);
          return;
        }
        if (i !== activeLepIndex) {
          activeLepIndex = i;
          renderFold();
        } else {
          openCaseModal(panel.dataset.projectId);
        }
      });
    });

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && activeLepIndex < lepItems.length - 1) {
        activeLepIndex++;
        renderFold();
      } else if (e.key === 'ArrowLeft' && activeLepIndex > 0) {
        activeLepIndex--;
        renderFold();
      }
    });

    let startX = null;
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      startX = e.clientX;
    });
    stage.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (dx < -45 && activeLepIndex < lepItems.length - 1) {
        activeLepIndex++;
        renderFold();
      } else if (dx > 45 && activeLepIndex > 0) {
        activeLepIndex--;
        renderFold();
      }
    });

    window.addEventListener('resize', renderFold);
    renderFold();
  }

  // -------------------------------------------------------------------------
  // SELECTED WORK — BENTO GRID (8 FEATURED) & FULL ARCHIVE INDEX (38 PROJECTS)
  // -------------------------------------------------------------------------
  function renderWork() {
    const bento = document.getElementById('work-bento');
    const indexList = document.getElementById('work-index');
    const preview = document.getElementById('index-preview');
    const previewImg = document.getElementById('index-preview-img');

    const filteredFeatured = activeFilter === 'all'
      ? FEATURED_PROJECTS
      : ALL_BEHANCE_PROJECTS.filter((p) => p.category === activeFilter).slice(0, 8);

    const filteredAll = activeFilter === 'all'
      ? ALL_BEHANCE_PROJECTS
      : ALL_BEHANCE_PROJECTS.filter((p) => p.category === activeFilter);

    bento.innerHTML = filteredFeatured.map((p, idx) => {
      const spanClass = activeFilter === 'all' && p.layout
        ? p.layout
        : (idx % 2 === 0 ? 'bento-card--wide' : 'bento-card--narrow');
      const tags = p.tags || [p.category.toUpperCase(), 'BEHANCE'];
      return `
        <article class="bento-card ${spanClass}" data-project-id="${p.id}" role="listitem" tabindex="0" aria-label="View ${p.title}">
          <img class="bento-card__img" src="${p.image}" alt="${p.title}" loading="lazy">
          <div class="bento-card__scrim" aria-hidden="true"></div>
          <div class="bento-card__top">
            <div>
              <span class="bento-card__idx">${p.num} / ${p.year}</span>
              <h3 class="bento-card__title">${p.title}</h3>
            </div>
            <span class="bento-card__arrow" aria-hidden="true">↗</span>
          </div>
          <div class="bento-card__bottom">
            <div class="bento-card__tags">
              ${tags.map((t) => `<span class="bento-pill">${t}</span>`).join('')}
            </div>
            <span class="bento-card__client">${p.client}</span>
          </div>
        </article>
      `;
    }).join('');

    indexList.innerHTML = filteredAll.map((p) => `
      <article class="index-row" data-project-id="${p.id}" data-preview="${p.image}" role="listitem" tabindex="0">
        <span class="index-row__num">${p.num}</span>
        <h3 class="index-row__title">${p.title}</h3>
        <span class="index-row__client">${p.client}</span>
        <span class="index-row__cat">${p.category}</span>
        <span class="index-row__year">${p.year}</span>
        <span class="index-row__arrow" aria-hidden="true">↗</span>
      </article>
    `).join('');

    bento.hidden = activeView !== 'grid';
    indexList.hidden = activeView !== 'index';

    document.querySelectorAll('.bento-card, .index-row').forEach((item) => {
      const handleOpen = () => {
        const isFeatured = FEATURED_PROJECTS.some((fp) => fp.id === item.dataset.projectId);
        if (isFeatured) {
          openCaseModal(item.dataset.projectId);
        } else {
          openProjectSummaryModal(item.dataset.projectId);
        }
      };
      item.addEventListener('click', handleOpen);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleOpen(); }
      });
    });

    if (window.matchMedia('(pointer: fine)').matches) {
      indexList.querySelectorAll('.index-row').forEach((row) => {
        row.addEventListener('mouseenter', () => {
          previewImg.src = row.dataset.preview;
          preview.classList.add('is-visible');
        });
        row.addEventListener('mousemove', (e) => {
          preview.style.left = `${e.clientX + 24}px`;
          preview.style.top = `${e.clientY - 12}px`;
        });
        row.addEventListener('mouseleave', () => {
          preview.classList.remove('is-visible');
        });
      });
    }
  }

  function initWorkControls() {
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-pill').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderWork();
      });
    });

    document.querySelectorAll('.view-switch__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeView = btn.dataset.view;
        document.querySelectorAll('.view-switch__btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderWork();
      });
    });

    renderWork();
  }

  // -------------------------------------------------------------------------
  // SERVICES
  // -------------------------------------------------------------------------
  function renderServices() {
    const list = document.getElementById('services-list');
    if (!list) return;

    list.innerHTML = SERVICES.map((s) => `
      <div class="service-row">
        <span class="service-row__num">${s.num}</span>
        <h3 class="service-row__title">${s.title}</h3>
        ${serviceMode === 'visuals'
          ? `<div class="service-row__visuals">
              ${s.thumbs.map((src) => `<div class="service-thumb"><img src="${src}" alt="${s.title} specimen" loading="lazy"></div>`).join('')}
            </div>`
          : `<div class="service-row__details">
              <p>${s.description}</p>
              <div class="service-row__deliverables">
                ${s.deliverables.map((d) => `<span class="service-chip">${d}</span>`).join('')}
              </div>
            </div>`
        }
      </div>
    `).join('');
  }

  function initServices() {
    document.querySelectorAll('[data-service-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        serviceMode = btn.dataset.serviceMode;
        document.querySelectorAll('[data-service-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderServices();
      });
    });
    renderServices();
  }

  // -------------------------------------------------------------------------
  // LIGHTBOX FOR FULL-SCREEN IMAGE ZOOM
  // -------------------------------------------------------------------------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  function openLightbox(images, startIndex) {
    lightboxImages = images;
    lightboxIndex = startIndex;
    lightboxImg.src = lightboxImages[lightboxIndex];
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  function initLightbox() {
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
      lightboxImg.src = lightboxImages[lightboxIndex];
    });
    document.getElementById('lightbox-next').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
      lightboxImg.src = lightboxImages[lightboxIndex];
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
    });
  }

  // -------------------------------------------------------------------------
  // BEHANCE-STYLE FULL PROJECT GALLERY MODAL
  // -------------------------------------------------------------------------
  const caseModal = document.getElementById('case-modal');
  const caseBody = document.getElementById('case-body');
  const caseIndexTag = document.getElementById('case-index-tag');

  function openCaseModal(id) {
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return openProjectSummaryModal(id);
    const p = FEATURED_PROJECTS[idx];
    const nextProject = FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length];

    // Collect all gallery image URLs for lightbox navigation
    const allGalleryImgs = [];
    p.modules.forEach((mod) => {
      if (mod.type === 'images') {
        mod.items.forEach((src) => allGalleryImgs.push(src));
      }
    });

    let imgCounter = 0;
    const modulesHTML = p.modules.map((mod) => {
      if (mod.type === 'heading') {
        return `<h3 class="behance-section-heading">${mod.text}</h3>`;
      }
      if (mod.type === 'videos') {
        return `
          <div class="behance-video-grid">
            ${mod.items.map((_, rIdx) => `
              <a class="behance-video-wrap" href="${p.behanceUrl}" target="_blank" rel="noopener" aria-label="Watch ${p.title} Reel ${rIdx + 1} on Behance">
                <span class="mono-tag" style="color:rgba(246,245,241,0.6);">REEL 0${rIdx + 1}</span>
                <span class="behance-reel-play" aria-hidden="true">▶</span>
                <span class="mono-tag" style="color:var(--paper);">WATCH ON BEHANCE ↗</span>
              </a>
            `).join('')}
          </div>
        `;
      }
      if (mod.type === 'images') {
        return `
          <div class="behance-row behance-row--${mod.cols}">
            ${mod.items.map((src) => {
              const currIdx = imgCounter++;
              return `
                <div class="behance-tile" data-zoom-idx="${currIdx}" role="button" tabindex="0" aria-label="Zoom ${p.title} image ${currIdx + 1}">
                  <img src="${src}" alt="${p.title} project artwork ${currIdx + 1}" loading="lazy">
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
      return '';
    }).join('');

    caseIndexTag.textContent = `PROJECT ${String(idx + 1).padStart(2, '0')} / ${String(FEATURED_PROJECTS.length).padStart(2, '0')} · ${allGalleryImgs.length} ASSETS`;
    caseBody.innerHTML = `
      <h2 class="case-title" id="case-title">${p.title}</h2>
      <p class="case-subtitle">${p.subtitle}</p>

      <div class="case-meta-grid">
        <div>
          <span class="mono-label">PUBLISHED</span>
          <div class="case-meta-val">${p.published}</div>
        </div>
        <div>
          <span class="mono-label">CREATIVE FIELDS</span>
          <div class="case-meta-val">${p.fields}</div>
        </div>
        <div>
          <span class="mono-label">TOOLS</span>
          <div class="case-meta-val">${p.tools}</div>
        </div>
        <div>
          <span class="mono-label">BEHANCE</span>
          <div class="case-meta-val"><a href="${p.behanceUrl}" target="_blank" rel="noopener" style="text-decoration:underline;">Open Gallery ↗</a></div>
        </div>
      </div>

      <div class="case-section">
        <span class="mono-label">PROJECT OVERVIEW</span>
        <p>${p.overview}</p>
      </div>

      <div class="case-section">
        <span class="mono-label">TAGS &amp; PALETTE</span>
        <div class="service-row__deliverables" style="margin-bottom:0.9rem;">
          ${p.tags.map((t) => `<span class="service-chip">${t}</span>`).join('')}
        </div>
        <div class="case-swatches">
          ${p.palette.map((hex) => `
            <div class="swatch">
              <span class="swatch__dot" style="background:${hex};"></span>
              <span class="swatch__hex">${hex}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="behance-canvas" aria-label="Full project artwork presentation">
        ${modulesHTML}
      </div>

      <div class="behance-thanks">
        <p>“If you've scrolled this far and like what you see, let's collaborate on your next brand.”</p>
        <a href="mailto:rs9868502821@gmail.com">EMAIL: RS9868502821@GMAIL.COM ↗</a>
      </div>

      <div class="case-next-bar">
        <div>
          <span class="mono-label">NEXT PROJECT</span>
          <strong>${nextProject.title}</strong>
        </div>
        <button class="case-next-btn" id="case-next-btn" type="button">
          NEXT PROJECT →
        </button>
      </div>
    `;

    // Wire click-to-zoom lightbox on every project tile
    caseBody.querySelectorAll('.behance-tile').forEach((tile) => {
      const zoom = () => openLightbox(allGalleryImgs, Number(tile.dataset.zoomIdx));
      tile.addEventListener('click', zoom);
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zoom(); }
      });
    });

    caseModal.hidden = false;
    document.getElementById('case-panel').scrollTop = 0;
    requestAnimationFrame(() => caseModal.classList.add('is-open'));
    document.body.classList.add('no-scroll');

    document.getElementById('case-next-btn').addEventListener('click', () => {
      openCaseModal(nextProject.id);
    });
  }

  function openProjectSummaryModal(id) {
    const idx = ALL_BEHANCE_PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const p = ALL_BEHANCE_PROJECTS[idx];
    const nextProject = ALL_BEHANCE_PROJECTS[(idx + 1) % ALL_BEHANCE_PROJECTS.length];

    caseIndexTag.textContent = `ARCHIVE ${p.num} / 038`;
    caseBody.innerHTML = `
      <img class="case-hero-img" src="${p.image}" alt="${p.title} cover">
      <h2 class="case-title" id="case-title">${p.title}</h2>
      <p class="case-subtitle">${p.client} — ${p.year}</p>

      <div class="case-meta-grid">
        <div>
          <span class="mono-label">CLIENT</span>
          <div class="case-meta-val">${p.client}</div>
        </div>
        <div>
          <span class="mono-label">CATEGORY</span>
          <div class="case-meta-val">${p.category.toUpperCase()}</div>
        </div>
        <div>
          <span class="mono-label">YEAR</span>
          <div class="case-meta-val">${p.year}</div>
        </div>
        <div>
          <span class="mono-label">SOURCE</span>
          <div class="case-meta-val"><a href="${p.behanceUrl}" target="_blank" rel="noopener" style="text-decoration:underline;">Behance Gallery ↗</a></div>
        </div>
      </div>

      <div class="case-section">
        <span class="mono-label">PROJECT OVERVIEW</span>
        <p>${p.summary}</p>
      </div>

      <div class="case-next-bar">
        <a class="case-next-btn" href="${p.behanceUrl}" target="_blank" rel="noopener">
          VIEW FULL PROJECT ON BEHANCE ↗
        </a>
        <button class="case-next-btn" id="case-next-btn" type="button" style="background:transparent;color:var(--ink);border:1px solid var(--ink);">
          NEXT (${nextProject.num}) →
        </button>
      </div>
    `;

    caseModal.hidden = false;
    document.getElementById('case-panel').scrollTop = 0;
    requestAnimationFrame(() => caseModal.classList.add('is-open'));
    document.body.classList.add('no-scroll');

    document.getElementById('case-next-btn').addEventListener('click', () => {
      const nextIsFeatured = FEATURED_PROJECTS.some((fp) => fp.id === nextProject.id);
      if (nextIsFeatured) openCaseModal(nextProject.id);
      else openProjectSummaryModal(nextProject.id);
    });
  }

  function closeCaseModal() {
    caseModal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { caseModal.hidden = true; }, 420);
  }

  function initCaseModal() {
    document.getElementById('case-close').addEventListener('click', closeCaseModal);
    document.getElementById('case-backdrop').addEventListener('click', closeCaseModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.hidden && caseModal.classList.contains('is-open')) {
        closeCaseModal();
      }
    });
  }

  // -------------------------------------------------------------------------
  // PRACTICE PERSPECTIVES
  // -------------------------------------------------------------------------
  function initPerspectives() {
    const quoteEl = document.getElementById('testimonial-quote');
    const avatarEl = document.getElementById('testimonial-avatar');
    const nameEl = document.getElementById('testimonial-name');
    const roleEl = document.getElementById('testimonial-role');
    const counterEl = document.getElementById('test-counter');

    const render = () => {
      const t = PERSPECTIVES[activePerspective];
      quoteEl.style.opacity = '0';
      setTimeout(() => {
        quoteEl.textContent = t.quote;
        avatarEl.textContent = t.initials;
        nameEl.textContent = t.name;
        roleEl.textContent = t.role;
        counterEl.textContent = `${String(activePerspective + 1).padStart(2, '0')} / ${String(PERSPECTIVES.length).padStart(2, '0')}`;
        quoteEl.style.opacity = '1';
      }, 180);
    };

    document.getElementById('test-prev').addEventListener('click', () => {
      activePerspective = (activePerspective - 1 + PERSPECTIVES.length) % PERSPECTIVES.length;
      render();
    });
    document.getElementById('test-next').addEventListener('click', () => {
      activePerspective = (activePerspective + 1) % PERSPECTIVES.length;
      render();
    });
  }

  // -------------------------------------------------------------------------
  // FAQ ACCORDION
  // -------------------------------------------------------------------------
  function initFAQ() {
    const list = document.getElementById('faq-list');
    if (!list) return;

    list.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel">
          <div class="faq-panel__inner">
            <p>${item.a}</p>
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('is-open');
        list.querySelectorAll('.faq-item').forEach((i) => {
          i.classList.remove('is-open');
          i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // CONTACT FORM, EMAIL COPY, TOAST & BACK TO TOP
  // -------------------------------------------------------------------------
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => { toast.hidden = true; }, 320);
    }, 2800);
  }

  function initContact() {
    const copyBtn = document.getElementById('copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email;
        try {
          await navigator.clipboard.writeText(email);
          showToast('EMAIL COPIED — RS9868502821@GMAIL.COM');
        } catch {
          showToast('RS9868502821@GMAIL.COM');
        }
      });
    }

    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('#f-name').value.trim();
        const email = form.querySelector('#f-email').value.trim();
        const msg = form.querySelector('#f-message').value.trim();

        if (!name || !email || !msg || !email.includes('@')) {
          status.textContent = 'Please complete all required fields.';
          return;
        }

        status.textContent = `Thank you, ${name}. Inquiry received — I'll respond shortly.`;
        showToast('INQUIRY SENT SUCCESSFULLY');
        form.reset();
      });
    }

    const backTop = document.getElementById('back-to-top');
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // -------------------------------------------------------------------------
  // BOOT
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeaderAndMenu();
    initClock();
    initHeroDeck();
    initManifesto();
    initLeporello();
    initWorkControls();
    initServices();
    initLightbox();
    initCaseModal();
    initPerspectives();
    initFAQ();
    initContact();
  });
})();
