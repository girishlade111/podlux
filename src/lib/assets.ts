import urlMap from "../../research/manifests/url-to-local.json";

export const ASSETS = {
  // Brand & Meta
  logoPurple: "/assets/cdn/39fd8131_6ad6bfc939d8c3b16a41609c_2442741209e3b8c3748c26cd58908543_Logo.svg",
  logoFooterWhite: "/assets/cdn/e9be814b_6aed2e7b90bb60cd6d90a15b_1f06417d50215286899c9f1f76efd97f_Footer_Logo_Icon.svg",
  logoStyleGuideBlack: "/assets/cdn/b894f124_6af7dc4fb85b58bb9a78a94f_Podlux.webp",
  footerBg: "/assets/cdn/d1a0c4cb_6afd9ab79fcbd42a6b5759d7_Footer_Bog.webp",
  featuredBgGrid: "/assets/cdn/621ff82b_6af831e3b85b58bb9a821f11_d2b95ce9863a2dc60b47302ac5678497_BG_Image.png",
  hostCardBgRays: "/assets/cdn/fea7e46a_6aea8f6f1c60ec5428bbbcb0_Host_Bg_Image.webp",
  ogGraphImage: "/assets/cdn/ac768bf7_6af7f5f157696f1d08c33308_Graph_Image.png",
  favicon32: "/assets/cdn/daaede8a_6af87c9d0930741d6ab363f6_Favicon.png",
  favicon180: "/assets/cdn/d5c84231_6af87c9dac2d46b0846b2a19_Favicon.png",

  // Hero
  heroWaveform: "/assets/cdn/0ffce234_6ad6cca4cd66b38f4a6bf686_Wave_Icon.svg",
  heroStarIcon: "/assets/cdn/1e71b8d4_6ad6c9f8cd66b38f4a6b37dd_Icon.svg",
  heroPurpleOutline: "/assets/cdn/19d60d4b_6ad6cf0266a4025030c7863a_Round_Box.webp",
  heroMicrophone: "/assets/cdn/2262f91b_6ad6cf6a13e26881c04f9d70_Micor.webp",
  musicNotePurple: "/assets/cdn/97c039f4_6aed295d16ce867181b8fb6e_Music_Icon.svg",
  musicNoteOrange: "/assets/cdn/c9a6780c_6aed295a04aa34248fa31580_Music_Icon_Two.svg",

  // Tickers & Section Edges
  tickerSoundIcon: "/assets/cdn/10315f5f_6ad9994c6d36a47e5ddef14e_Sound_Icon.svg",
  labelIcon: "/assets/cdn/a36e77f4_6ad99ddc9291300ea51b384a_Label_Icon.svg",
  marqueeTopWave: "/assets/cdn/4dc2ba2d_6af950b51224a3892dd7bcf0_Mar_Top.png",
  marqueeBottomWave: "/assets/cdn/c10076fe_6af950b579c0e4f0e73d7626_Mar_Bottom.png",
  giantMarqueeSound: "/assets/cdn/38263c0b_6adc3726399c5cc018e98ce4_Sound.svg",

  // Home & About Studio Banners
  homeBannerStudio: "/assets/cdn/d1ea210a_6adc349fa79153ce7b3a63ec_Banner_Image.webp",
  aboutBannerStudio: "/assets/cdn/7d84b516_6af3fa4dc140a5e0d98307cb_About_Banner_Image.webp",
  contactBanner: "/assets/cdn/423e9b8d_6af72ec8d85f9337c935638c_Contact_Banner_Image.webp",

  // Background Video
  videoMp4: "/assets/cdn/414bb279_6acdb92c4ca443dbda08af53_6af83a7972f986bd38711688_Podcust_mp4.mp4",
  videoWebm: "/assets/cdn/f60ee2dc_6acdb92c4ca443dbda08af53_6af83a7972f986bd38711688_Podcust_webm.webm",
  videoPoster: "/assets/cdn/0623c63b_6acdb92c4ca443dbda08af53_6af83a7972f986bd38711688_Podcust_poster.0000000.jpg",
  videoPauseIcon: "/assets/cdn/b43e35a6_628299f8aa233b83918e24fd_Pause.svg",
  videoPlayIcon: "/assets/cdn/edee6752_628298b20ae0236682d4b87f_Play-24.svg",

  // Episode Card Icons
  epSoundWhite: "/assets/cdn/f0aff131_6add96a7fc1021a5c26eaecf_White_Icon.svg",
  epChevrons: "/assets/cdn/0243d9b6_6add96e384aac2f5a36006fe_Arrow_Icon.svg",
  epClock: "/assets/cdn/fbdb3c13_6add977657ea53ae58ee056d_Watch_Icon.svg",
  epMicSmall: "/assets/cdn/6769ae07_6add9b367cf0487f2049d917_Micophone.svg",
  epWatermarkMic: "/assets/cdn/7269b2df_6add9bfe86ce994badcc7fc2_Micor_Icon.svg",
  epDetailClockWhite: "/assets/cdn/585bbba6_6af7eb23c7280f9ee2c794c7_Time_Icon.png",
  epDetailMicWhite: "/assets/cdn/2529091e_6af7eb8561ae74f71bee12a7_White_Icon_Item.png",
  listenMarks: [
    "/assets/cdn/567990ef_6ae7ff2bd883432b311c18f0_Icon_Two.svg",
    "/assets/cdn/36f44227_6ae7ff2bf56a03d13d55280c_Icon_Four.svg",
    "/assets/cdn/b2225fac_6ae7ff2b4c5f5b90312cd5e6_Icon_Three.svg",
    "/assets/cdn/b93a37ec_6ae7ff2bd5d7d3e0a45b5651_Icon_one.svg",
    "/assets/cdn/91ca5145_6ae7ff2be86c687666c2a9b5_Icon_Five.svg",
  ],

  // Episode Covers & Detail Banners
  ep01Cover: "/assets/cdn/c7e45417_6af6ebf01ff4560a0b5c22e5_One.webp",
  ep02Cover: "/assets/cdn/7a11dace_6af6ec41e44fa3d6464faa1b_Image_Two.webp",
  ep03Cover: "/assets/cdn/1ba87ac0_6af6ec68793de0811192bb0a_Three.webp",
  ep04Cover: "/assets/cdn/793cdfd3_6af6ec8c1ac74c6ac69de170_Four.webp",
  ep05Cover: "/assets/cdn/996812c2_6af6eca9855fd406311f6f78_Five.webp",
  ep01Banner: "/assets/cdn/6ea2bb9d_6af7ee3feae56f54a599d5cc_Epi_One.webp",
  ep02Banner: "/assets/cdn/dc13d0b8_6af7ee1b1224a3892dac4783_Epi_Two.webp",
  ep03Banner: "/assets/cdn/c8835f7e_6af7ee0e78008228b62e4c83_Epid_Three.webp",
  ep04Banner: "/assets/cdn/a903da2b_6af7edff56e6ddc7453141b8_Epi_Four.webp",
  ep05Banner: "/assets/cdn/11513710_6af7edd0c154f2a749e2fa7b_Epi_Five.webp",

  // Gallery
  gallery01: "/assets/cdn/38f155de_6ae80478c515c98bc5aac948_Oe.webp",
  gallery02: "/assets/cdn/4ecf0b74_6ae80479c3d1d1d530727148_Two.webp",
  gallery03: "/assets/cdn/a3f64483_6ae804781fa90828201f6d93_Three.webp",
  gallery04: "/assets/cdn/166981a6_6ae80478a7cc752ad8228d76_Four.webp",

  // Featured Podcast
  featuredMain01: "/assets/cdn/8dfd6255_6ae81368e1b0ba8cd7cba223_Featured_Image.webp",
  featuredMain02: "/assets/cdn/f856be14_6af00e26b184b2f5a68beb1c_Image_Left_Two.webp",
  featuredMain03: "/assets/cdn/9b906bc9_6af00e2cf1f7f9c3e5b0ebee_Image_Left_Three.webp",
  featuredSupport01: "/assets/cdn/f33a584e_6ae81789f56a03d13d5a93e0_Feature_Box_Image.webp",
  featuredSupport02: "/assets/cdn/372787c7_6af00cc9afd1b8985f17d659_Image_Two.webp",
  featuredSupport03: "/assets/cdn/f49d94a6_6af00cc95db187a49dfa2a13_Image_Three.webp",

  // Hosts
  host01: "/assets/cdn/18b2ccc9_6aea94ca6c74c420ea427f05_7b11bcadcdf682c201fea190774855f3_Image_One.webp",
  host02: "/assets/cdn/7df08a10_6aea94c7181bb038bdfda9e9_Image_Two.webp",
  host03: "/assets/cdn/65ccf89f_6aea94c3ff3e1acb140b8ed3_Image_Three.webp",
  host04: "/assets/cdn/9859e1ca_6aea94bfeb0b756185b50d50_Image_Four.webp",
  host05: "/assets/cdn/c7c13b4e_6afd94d4974cf9bcd47268b0_Jhon.png",
  host06: "/assets/cdn/a37d09f7_6afaa0de8c7f75cb7d1128e2_Lou_Image.png",

  // Pricing
  pricingSparkle: "/assets/cdn/1b9d0428_6aeacc1567ea436a85ae230e_Star_ICon.svg",
  pricingCheck: "/assets/cdn/63e274be_6aeaca0c24a46ea58e5deffb_Icon_White.svg",
  pricingCross: "/assets/cdn/bcbc3c09_6aeacd3dde1d57b95fea8395_Cross_Icon.svg",

  // Reviews
  reviewStar: "/assets/cdn/5b25149a_6b05a78522d768ba48597516_podlux-star.svg",
  reviewQuote: "/assets/cdn/2de363c4_6aeb4efc970096c683072e01_Qoutation_Icon.svg",
  arrowLeft: "/assets/cdn/c2d06e36_6b05a78581215f109d4dba16_podlux-arrow-left.svg",
  arrowRight: "/assets/cdn/55b8afab_6b05a785000aec916bd0b4c8_podlux-arrow-right.svg",
  homeReview01: "/assets/cdn/67353ed9_6af860627ab7472980d10aa1_c7c2a0f4e6acacb2e67e8bff9ef4a2cb_Image_One.webp",
  homeReview02: "/assets/cdn/1c90d063_6aeb4bf54334fe9e041c9a1c_d478111d2a9a3c54f0e95a7d13732bda_Tes_Image.webp",
  homeReview03: "/assets/cdn/dc819f1e_6af8606bfb2e13f8c6203007_e0086893ea240fd920ccd84b6a136224_Image_Three.webp",
  homeReview04: "/assets/cdn/7826b439_6af86067e60d5ea5c447ee2d_6a5a25414e3b41fcec1bbd5ceef7b6d3_Image_Two.webp",

  aboutReview01: "/assets/cdn/38d56b1e_6af542d2a8806f8d35025215_e1da37a2a89952184251c1d7b3247054_Imgae_One.png",
  aboutReview02: "/assets/cdn/301fde65_6af542ce47907d0f958c334f_64e660ac0c1b9f6347911f2d867813f5_Image_Two.png",
  aboutReview03: "/assets/cdn/a13361d4_6af54be6f1a1c823365d2c43_aca41be7e27f32324d31642474eba9a2_Image_Three.png",
  aboutReview04: "/assets/cdn/507d3ee6_6af54bd9ee940d6959fcd21e_c2218402da36ebb4a7a8ea51210c4fde_Image_Six.png",
  aboutReview05: "/assets/cdn/ba6266b0_6af54bdff1a1c823365d2b19_ace11ce3d9cb4b94db362ba39fe8c5e6_Image_Five.png",
  aboutReview06: "/assets/cdn/02337147_6af54be274e47a86a258720d_818ff6d9e43166ad967b7d8299d96a61_Image_Four.png",

  // About Stats & Features & Journey
  statEpisodesIcon: "/assets/cdn/b62c2e3d_6af3fe82ecc9702c7a097e53_Card_Icon.svg",
  statListenersIcon: "/assets/cdn/3722c61e_6af40049364465a1feb2a7bd_Card_Icon_Two.svg",
  statGuestsIcon: "/assets/cdn/fa1084ee_6af4004486ed7e29e8dbf642_Card_Icon_Three.svg",
  featureAward: "/assets/cdn/a044da42_6b05a785000aec916bd0b4db_podlux-feature-award.svg",
  featureShield: "/assets/cdn/9642df77_6b05a78574f7c6eeee60aa13_podlux-feature-shield.svg",
  featureUsers: "/assets/cdn/c3491124_6b05a785000aec916bd0b4fe_podlux-feature-users.svg",
  journeyMissionImg: "/assets/cdn/3425f3ef_6af53f87644a6e1125d6927a_Journy_Image.webp",
  journeyVisionImg: "/assets/cdn/9b906bc9_6af00e2cf1f7f9c3e5b0ebee_Image_Left_Three.webp",

  // Blog
  blog01Cover: "/assets/cdn/97309f17_6af70a3ef6467d07c3b8fcc9_Blog_Six.webp",
  blog02Cover: "/assets/cdn/0c8c3350_6af709d93020f144022a8584_Blog_FIve.webp",
  blog03Cover: "/assets/cdn/fc16d561_6af709a4d81aef46cbac1551_Blog_Four.webp",
  blog04Cover: "/assets/cdn/56d19e08_6af7097098628af79b8f882d_Blog_Three.webp",
  blog05Cover: "/assets/cdn/b02582e6_6af70930b96dbab9e878e6fc_Blog_Two.webp",
  blog06Cover: "/assets/cdn/39d2fcfb_6af707ed794f66222ebd2a1f_Blog_One.webp",

  blog01Banner: "/assets/cdn/15258785_6af70a83168a74e89fe6ceec_Banner_Six.webp",
  blog02Banner: "/assets/cdn/3e36d2a9_6af709e4d113813d628d4af4_Banner_Five.webp",
  blog03Banner: "/assets/cdn/48b881ff_6af709add113813d628d2f6d_Banner_Four.webp",
  blog04Banner: "/assets/cdn/5afceccb_6af70979ccd067747862b9f7_Banner_Three.webp",
  blog05Banner: "/assets/cdn/d56a76fc_6af7093bfa9846b5cfd9cb66_Banner_Tw.webp",
  blog06Banner: "/assets/cdn/4ffbca6e_6af70803f858f3ee967f6b7b_Banner_One.webp",

  blog01Author: "/assets/cdn/75abf850_6afd9c9c8426cd4eaebd1783_One.jpeg",
  blog02Author: "/assets/cdn/a1dcc281_6afd9d413f5e3f89c7bfe383_Two.jpeg",
  blog03Author: "/assets/cdn/0c284a72_6afd9d75b868c7a33cc002a5_Three.jpeg",
  blog04Author: "/assets/cdn/07a05c35_6afd9d8b6b27b040702f0a5c_Four.jpeg",
  blog05Author: "/assets/cdn/7c873102_6afd9d9e8426cd4eaebd8828_Five.jpeg",
  blog06Author: "/assets/cdn/7e3fea27_6afd9db1974cf9bcd4775271_Six.jpeg",

  blogInlineRichImg: "/assets/cdn/16ab0e43_6af70866ebfd079082887765_Rich_Image.webp",

  // FAQ & 401
  faqArrow: "/assets/cdn/d189e822_6aed23fe643e646ea6ddd578_Arrwo_Icon_FAQ.svg",
  lock401: "/assets/cdn/461e6b8f_6af7f1e500c4433bf924e0e1_Lock_Icon.webp",
} as const;

export function resolveLocalAsset(cdnUrl: string): string {
  const map = urlMap as Record<string, string>;
  return map[cdnUrl] ?? cdnUrl;
}
