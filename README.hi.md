# dsh-clinic

**एक ही रन में DeepSeek Harness प्लगइन सत्यापित करें—पैकेज संरचना, Cordis अनुबंध, सैंडबॉक्स स्मोक और इकोसिस्टम सूची जांच।**

[简体中文](README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [हिन्दी](README.hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-clinic?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-clinic) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-clinic/smoke.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-clinic/actions/workflows/smoke.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-clinic?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-clinic?ref=badge)

> टूलचेन एकीकरण सूचना: यह क्षमता `dsh-dev` में एकीकृत हो चुकी है (नए वर्कफ़्लो के लिए `npx dsh-dev clinic` को प्राथमिकता दें); यह रिपॉजिटरी पिछली संगतता के लिए उपलब्ध है। पूर्व नाम `@perrylink/dsh-plugin-doctor`; इसे किसी अन्य लेखक के बिना-स्कोप वाले npm पैकेज `dsh-plugin-doctor` से भ्रमित न करें।

## अवलोकन

`dsh-clinic` DeepSeek Harness प्लगइन के लिए शून्य-निर्भरता वाला स्टैटिक चेकर और बिना-कुंजी सैंडबॉक्स स्मोक डिटेक्टर है। यह सत्यापन को चार समूहों—`R` (पैकेज संरचना), `K` (Cordis v4 अनुबंध), `D` (अस्थायी सैंडबॉक्स स्मोक), और `CC` (इकोसिस्टम निर्देशिका चेकलिस्ट)—तथा होस्ट-सरफेस `X` जांचों में बांटता है और छह-स्थिति निर्णय व निर्धारित एग्ज़िट कोड `0`–`6` देता है।

## त्वरित शुरुआत

1. DSH प्लगइन के रूप में इंस्टॉल करें या सीधे CLI के रूप में चलाएं:

```sh
dsh plugin --profile web add dsh-clinic
```

2. बिना इंस्टॉल या नेटवर्क कॉल के ऑफ़लाइन स्टैटिक गेट चलाएं:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. GitHub Actions में सीधे `action.yml` (`uses: PerryLink/dsh-clinic@main`) या बंडल किए गए `plugin-doctor.yml` वर्कफ़्लो का उपयोग करें।

## मुख्य क्षमताएं

- **R | पैकेज संरचना (`R0`–`R8`)**: मैनिफ़ेस्ट फ़ील्ड, `dsh.bundle.patch`, टारबॉल सामग्री, `cordis.patch.yml`, एंट्री एक्सपोर्ट, डिपेंडेंसी स्कोप, `engines`, और `files` अनुमति सूची की जांच करता है।
- **K | Cordis अनुबंध (`K1`–`K16`)**: अनुपस्थित `inject` घोषणाओं, `ctx` सीरियलाइज़ेशन जोखिमों, `ctx.effect` के बाहर टाइमर/लिसनर, हटाए गए v3 API, और नेस्टेड एक्टिवेशन स्पेक (`K15`) को चिह्नित करता है।
- **D | बिना-कुंजी सैंडबॉक्स स्मोक (`D0`–`D3`, `D9`)**: अस्थायी निर्देशिका में `npm pack`, `dsh plugin add`, `--dump-config`, और बिना-कुंजी हेडलेस बूट चलाता है जब तक `MISSING_CREDENTIAL` स्वच्छ बूट सिद्ध न कर दे।
- **CC | इकोसिस्टम चेकलिस्ट (`CC1`–`CC5`)**: प्रमाणन रजिस्ट्री v1, कैटलॉग बाधाएं और `dshWorkshop` फ़ील्ड जांचता है; `--format check` त्रि-स्थिति आउटपुट और झूठे-पास रोधी एग्ज़िट कोड (`2` अज्ञात समूहों के लिए, `6` पूर्णतः स्किप किए गए रन के लिए) शामिल हैं।

## कार्यप्रणाली

![dsh-clinic पांच-मार्ग सत्यापन फ़नल और एग्ज़िट कोड प्रवाह](docs/assets/dsh-clinic-flow-v5-light.svg)

एक ही शून्य-निर्भरता इंजन CLI (`doctor.mjs`) और DSH होस्ट प्लगइन (`plugin_doctor` / `/doctor`) दोनों को संचालित करता है। स्टैटिक समूह `R` और `K` `src/` (या फ़ॉलबैक `lib/`) की जांच करते हैं, `D` पृथक सैंडबॉक्स बूट करता है, और सबसे गंभीर स्थिति अंतिम निर्णय व एग्ज़िट कोड `0`–`6` तय करती है।

## कमांड, टूल और UI

| प्रविष्टि | प्रकार | विवरण |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI बाइनरी | शून्य-निर्भरता प्लगइन सत्यापक जो मानव-पठनीय, JSON, या `--format check` रिपोर्ट व `0`–`6` एग्ज़िट कोड देता है |
| `plugin_doctor` | मॉडल टूल | रीड-ओनली होस्ट टूल जो डिग्रेडेड समूहों को स्पष्ट रूप से दिखाता है |
| `/doctor` | स्लैश कमांड | सीधे DSH सत्र के भीतर प्लगइन सत्यापन चलाता है |
| `action.yml` | GitHub Action | `only: R,K` समर्थन के साथ तैयार CI गेट |

## कॉन्फ़िगरेशन

पूर्ण विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें। `dsh-clinic` का कोई प्लगइन-स्तरीय Config स्कीमा नहीं है; CLI फ़्लैग और टूल आर्ग्युमेंट से व्यवहार नियंत्रित करें:

| फ़्लैग | डिफ़ॉल्ट | विवरण |
| :--- | :--- | :--- |
| `--repo <path>` | आवश्यक | लक्ष्य प्लगइन रिपॉजिटरी या इंस्टॉल किए गए पैकेज का पथ |
| `--only <groups>` | सभी | अल्पविराम से पृथक समूह: `R`, `K`, `D`, `CC` (CI में ASCII उपनाम उपयोग करें) |
| `--no-smoke` | बंद | डायनामिक सैंडबॉक्स स्मोक छोड़ें; केवल स्टैटिक और चेकलिस्ट समूह चलाएं |
| `--dsh <version>` | Peer न्यूनतम | सैंडबॉक्स स्मोक के लिए लक्ष्य DSH संस्करण |
| `--json <path>` | कोई नहीं | JSON रिपोर्ट को फ़ाइल में लिखें (`-` stdout पर लिखता है) |
| `--format check` | `doctor` | इकोसिस्टम त्रि-स्थिति अनुबंध (`PASS` / `WARN` / `FAIL`) उत्सर्जित करें |
| `--workspace <root>` | स्वतः | `CC1`–`CC5` और `K14` के लिए परिवार वर्कस्पेस रूट निर्देशिका |
| `--allow-degraded` | बंद | पूर्णतः स्किप किए गए समूहों को स्पष्ट रूप से स्वीकार करें (अन्यथा `6` से बाहर निकलता है) |
| `--no-nested-activation` | चालू | `K15` नेस्टेड एक्टिवेशन स्पेक जांच अक्षम करें |

## सुरक्षा सीमाएं, अनुमतियां और ज्ञात सीमाएं

- **प्रमाणन या सुरक्षा ऑडिट नहीं**: पास रन केवल यह दर्शाता है कि मूल्यांकित जांच विफल नहीं हुईं; `dsh.standards` डिफ़ॉल्ट रूप से `not-run` रहता है।
- **स्टैटिक मोड में शून्य निष्पादन**: `R` और `K` कभी लक्ष्य कोड इंस्टॉल या निष्पादित नहीं करते; केवल `D` अस्थायी निर्देशिका में `npm pack` और बिना-कुंजी बूट चलाता है।
- **`@perrylink/dsh-plugin-doctor` से माइग्रेशन**: `dsh-clinic` जोड़ने से पहले पुराना पैकेज हटाएं ताकि दोनों `id: plugin-doctor` पंजीकृत न करें।

## संगतता

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · शून्य रनटाइम निर्भरताएं · अंतिम सत्यापन `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,808** (2026-11-01 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-clinic); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## एक्सटेंशन और उन्नत उपयोग

- बंडल किए गए `plugin-doctor.yml` को `.github/workflows/` में कॉपी करके सेल्फ-सर्विस CI बैज (Path A) अपनाएं (देखें [FOR-ADOPTERS.md](FOR-ADOPTERS.md))।
- पूर्ण नियम स्रोत और ऐतिहासिक स्कैन बेसलाइन [SPEC.md](SPEC.md) और [SURVEY.md](SURVEY.md) में हैं।

## सामान्य प्रश्न (FAQ)

- **एग्ज़िट कोड 6 क्यों मौजूद है?** यदि किसी अनुरोधित समूह की हर जांच स्किप हो जाए (जैसे `src/` या `lib/` न मिलना), तो `6` झूठे हरे CI गेट को रोकता है।
- **क्या यह CI में ऑफ़लाइन चल सकता है?** हां—`--only R,K --no-smoke` पास करें।
- **क्या npm पर बिना-स्कोप वाला `dsh-plugin-doctor` वही पैकेज है?** नहीं; वह किसी अन्य लेखक का पैकेज है। हमेशा `dsh-clinic` उपयोग करें।

## इकोसिस्टम और अंतरसंचालनीयता

`dsh-clinic` `dsh-codemod`, `dsh-test-drive`, और `dsh-score` के साथ PerryLink DSH प्लगइन परिवार का हिस्सा है। सभी 99 प्लगइन की सूची के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```sh
npm test
npm run check:readmes
```

लाइसेंस: [Apache-2.0](LICENSE)।

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-clinic) · [npm](https://www.npmjs.com/package/dsh-clinic)
<!-- /automd:footer -->
