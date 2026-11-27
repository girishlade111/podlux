import { describe, expect, it } from "vitest";
import { EPISODES } from "../../src/content/episodes";
import { ARTICLES } from "../../src/content/articles";
import { HOSTS } from "../../src/content/hosts";
import { PRICING_PLANS } from "../../src/content/pricing";
import { HOME_REVIEWS } from "../../src/content/home-reviews";
import { ABOUT_REVIEWS } from "../../src/content/about-reviews";
import { FAQS } from "../../src/content/faqs";

describe("Podlux content collections", () => {
  it("preserves all 5 episode records and exact slugs", () => {
    expect(EPISODES).toHaveLength(5);
    expect(EPISODES.map((e) => e.slug)).toEqual([
      "the-future-of-creativity-in-a-digital-world",
      "building-ideas-into-successful-businesses",
      "lessons-from-failure-growth-and-success",
      "finding-purpose-through-creativity-and-passion",
      "the-mindset-behind-meaningful-achievements",
    ]);
  });

  it("preserves all 6 blog records and legacy slugs", () => {
    expect(ARTICLES).toHaveLength(6);
    expect(ARTICLES.map((a) => a.slug)).toEqual([
      "what-weve-learned-along-the-way",
      "ideas-that-can-change-your-perspective",
      "building-a-podcast-people-remember",
      "behind-the-scenes-of-our-podcast",
      "lessons-from-our-most-inspiring-guests",
      "the-power-of-meaningful-conversations",
    ]);
  });

  it("preserves all 6 hosts, 2 pricing plans, 4 home reviews, 6 about reviews, 6 FAQs", () => {
    expect(HOSTS).toHaveLength(6);
    expect(PRICING_PLANS).toHaveLength(2);
    expect(HOME_REVIEWS).toHaveLength(4);
    expect(ABOUT_REVIEWS).toHaveLength(6);
    expect(FAQS).toHaveLength(6);
  });
});
