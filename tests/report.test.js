import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { productCards, productDetailSections } from "../src/data/productDetails.js";
import { studies } from "../src/data/studies.js";
import { companyBrands, hospitalPartners, journeyGallery, vietmedLogo } from "../src/data/portfolio.js";

const previews = JSON.parse(readFileSync("src/data/previews.json", "utf8"));
function checkImage(path) {
  assert.ok(existsSync("public" + path), path);
}

test("Album có ảnh gốc, ảnh thu nhỏ và nhóm hợp lệ", () => {
  assert.equal(new Set(journeyGallery.map(item => item.src)).size, journeyGallery.length);
  for (const item of journeyGallery) {
    assert.ok(item.group && item.alt);
    checkImage(item.src);
    checkImage(previews[item.src].src);
    assert.ok(previews[item.src].width > 0 && previews[item.src].height > 0);
  }
});

test("Logo được lưu cục bộ", () => {
  checkImage(vietmedLogo);
  for (const partner of [...companyBrands, ...hospitalPartners]) {
    if (partner.logo) checkImage(partner.logo);
    else assert.ok(partner.name);
  }
});

for (const product of productCards) {
  test(product.path, () => {
    const study = studies[product.category];
    assert.equal(product.path, "/products/" + product.category);
    assert.ok(study.model);
    assert.equal(new URL(study.source).protocol, "https:");
    for (const section of productDetailSections.slice(1, 5)) assert.ok(study[section.id], section.id);
    checkImage(product.image);
  });
}
