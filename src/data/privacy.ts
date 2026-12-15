// Gizlilik politikası (Crumble Yönetim uygulaması ve bu web sitesi).
// Müşteri sipariş uygulaması geliştirilmediği için metinden çıkarıldı.

import { ADDRESS_LINES, EMAIL } from "./info";

export type Lang = "tr" | "en";

export interface PrivacySection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface PrivacyText {
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
}

export const PRIVACY_UPDATED = "2026-12-15";

const COMPANY = "Crumble Cafe Gıda Pazarlama Ticaret Limited Şirketi";
const MERSIS = "0215062003000001";
const ADDRESS = ADDRESS_LINES.join(", ");

export const PRIVACY: Record<Lang, PrivacyText> = {
  tr: {
    title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
    updated: "Son güncelleme: 15 Aralık 2026",
    intro:
      "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (\"KVKK\") 10. maddesi uyarınca, Crumble Yönetim uygulamasını kullanırken ve crumbleofficial.com web sitesini ziyaret ederken kişisel verilerin nasıl işlendiğini anlatır.",
    sections: [
      {
        title: "Veri sorumlusu",
        paragraphs: [`${COMPANY}, ${ADDRESS} ("Crumble Kafe"). MERSİS: ${MERSIS}. E-posta: ${EMAIL}`],
      },
      {
        title: "Crumble Yönetim uygulaması",
        paragraphs: [
          "Crumble Yönetim, yalnızca Crumble Kafe ortaklarının kullandığı bir iç takip uygulamasıdır. Hesaplar kafe tarafından açılır; uygulama içinden kayıt olunmaz.",
        ],
        items: [
          "E-posta adresin ve hesap kimliğin: uygulamaya giriş için.",
          "Cihaz bildirim anahtarı: kafede yardım gerektiğinde ve önemli durumlarda telefonuna bildirim gönderebilmek için.",
          "Kafenin işletme kayıtları: uygulamada gösterilen satış, ürün, vardiya ve açık hesap bilgileri kafenin kendi kasa sisteminden gelir. Açık hesaplarda müşterinin adı yer alabilir.",
        ],
      },
      {
        title: "Web sitesinde",
        paragraphs: [
          "crumbleofficial.com'da form ya da üyelik yoktur. Ziyaret istatistikleri için, yalnızca sitedeki çerez bandında onay verirseniz Google Analytics kullanılır (sayfa görüntüleme, hangi bağlantılara tıklandığı, yaklaşık konum, cihaz ve tarayıcı bilgisi; çerezlerle). Onay vermezseniz Google Analytics yüklenmez; tercihinizi sayfanın altındaki \"Çerez tercihleri\" bağlantısından istediğiniz zaman değiştirebilirsiniz. Konum bölümündeki harita Google Haritalar'dan yüklenir. Bu hizmetlerin verileri Google'ın gizlilik politikasına tabidir.",
        ],
      },
      {
        title: "Hangi amaçlarla ve hangi hukuki sebeplerle?",
        items: [
          "Ortakların kafenin işleyişini takip etmesi ve kafede yardım gerektiğinde haberdar edilmesi. Hukuki sebep: temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatimiz (KVKK m. 5/2-f).",
          "Muhasebe ve vergi kayıtlarını tutmak. Hukuki sebep: kanuni yükümlülüğün yerine getirilmesi (KVKK m. 5/2-ç).",
          "Web sitesinin nasıl kullanıldığını genel olarak ölçmek. Hukuki sebep: çerez bandında verdiğin onay.",
        ],
      },
      {
        title: "Kimlere aktarıyoruz?",
        items: [
          "Supabase: Crumble Yönetim uygulamasının giriş ve veritabanı altyapısı.",
          "Expo ve Apple: bildirimlerin telefonuna iletilmesi için (yalnızca cihaz bildirim anahtarı ve bildirim metni).",
          "Google (Google Analytics, Google Haritalar): yalnızca web sitesinde, yukarıda anlatıldığı şekilde.",
          "Talep hâlinde yetkili kamu kurum ve kuruluşları: kanuni yükümlülükler için.",
        ],
        paragraphs: [
          "Bu hizmet sağlayıcıların sunucuları yurt dışında bulunabilir; bu durumda aktarım KVKK m. 9 kapsamında yurt dışına aktarımdır. Verilerini satmıyor, reklam amacıyla kullanmıyor ve başka üçüncü kişilerle paylaşmıyoruz.",
        ],
      },
      {
        title: "Ne kadar süre saklıyoruz?",
        items: [
          "Crumble Yönetim hesap bilgileri ve bildirim anahtarı: hesap kapatılana kadar.",
          "Satış ve muhasebe kayıtları: Türk Ticaret Kanunu ve Vergi Usul Kanunu gereği 10 yıl.",
          "Web sitesi istatistikleri: en fazla 14 ay.",
        ],
        paragraphs: ["Süre dolduğunda verilerin silinir, yok edilir ya da anonim hâle getirilir."],
      },
      {
        title: "Hesabını ve verilerini silmek",
        paragraphs: [
          "Crumble Yönetim hesabının kapatılmasını ve verilerinin silinmesini " +
            EMAIL +
            " adresine yazarak isteyebilirsin. Kanunen saklanması gereken muhasebe kayıtları süresi dolana kadar tutulur.",
        ],
      },
      {
        title: "Hakların",
        paragraphs: [
          "KVKK'nın 11. maddesi uyarınca; kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK'daki şartlar çerçevesinde silinmesini veya yok edilmesini ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğraman hâlinde zararın giderilmesini talep etme haklarına sahipsin.",
        ],
      },
      {
        title: "Başvuru ve iletişim",
        paragraphs: [
          `Başvurunu ${EMAIL} adresine e-postayla ya da ${ADDRESS} adresine yazılı olarak iletebilirsin. Başvurun en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`,
          "Bu politikayı değiştirirsek güncel hâlini bu sayfada yayınlarız.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 15 December 2026",
    intro:
      "This policy explains how your personal data is processed when you use the Crumble Yönetim app and visit crumbleofficial.com, in line with Turkey's Personal Data Protection Law No. 6698 (\"KVKK\"). The Turkish version prevails.",
    sections: [
      {
        title: "Data controller",
        paragraphs: [`${COMPANY}, ${ADDRESS}, Turkey ("Crumble Kafe"). MERSIS: ${MERSIS}. Email: ${EMAIL}`],
      },
      {
        title: "The Crumble Yönetim app",
        paragraphs: [
          "Crumble Yönetim is an internal app used only by the partners of Crumble Kafe. Accounts are created by the café; there is no sign-up in the app.",
        ],
        items: [
          "Your email address and account ID: to sign in.",
          "Device notification token: to notify you when the café needs help and about important events.",
          "The café's business records: the sales, product, shift and open-tab information shown in the app comes from the café's own point-of-sale system. Open tabs may include a customer's name.",
        ],
      },
      {
        title: "On the website",
        paragraphs: [
          "crumbleofficial.com has no forms or accounts. Google Analytics is used for visit statistics only if you accept it in the site's cookie banner (page views, which links are clicked, approximate location, device and browser, using cookies). If you decline, Google Analytics is not loaded; you can change your choice at any time via \"Çerez tercihleri\" at the bottom of the page. The map in the location section is loaded from Google Maps. Data collected by these services is subject to Google's privacy policy.",
        ],
      },
      {
        title: "Why, and on what legal basis",
        items: [
          "To let the partners follow how the café is running and alert them when the café needs help. Basis: our legitimate interest, provided your fundamental rights are not harmed (KVKK art. 5/2-f).",
          "To keep accounting and tax records. Basis: legal obligation (KVKK art. 5/2-ç).",
          "To measure in general how the website is used. Basis: the consent you give in the cookie banner.",
        ],
      },
      {
        title: "Who we share it with",
        items: [
          "Supabase: sign-in and database infrastructure for the Crumble Yönetim app.",
          "Expo and Apple: to deliver notifications to your phone (device notification token and notification text only).",
          "Google (Google Analytics, Google Maps): on the website only, as described above.",
          "Public authorities, when legally required.",
        ],
        paragraphs: [
          "These providers' servers may be located outside Turkey; in that case the transfer is a transfer abroad under KVKK art. 9. We don't sell your data, use it for advertising or share it with other third parties.",
        ],
      },
      {
        title: "How long we keep it",
        items: [
          "Crumble Yönetim account details and notification token: until the account is closed.",
          "Sales and accounting records: 10 years, as required by the Turkish Commercial Code and Tax Procedure Law.",
          "Website statistics: up to 14 months.",
        ],
        paragraphs: ["After that, data is deleted, destroyed or anonymised."],
      },
      {
        title: "Deleting your account and data",
        paragraphs: [
          "You can ask for your Crumble Yönetim account to be closed and your data deleted by emailing " +
            EMAIL +
            ". Accounting records that the law requires us to keep are kept until that period ends.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Under KVKK art. 11 you can ask whether your data is processed and request information about it; learn the purpose and whether it is used accordingly; know the third parties it is transferred to in Turkey or abroad; ask for correction, deletion or destruction and for those to be notified to recipients; object to a result against you arising solely from automated analysis; and claim compensation for damage caused by unlawful processing.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          `Send requests to ${EMAIL} or in writing to ${ADDRESS}, Turkey. We answer free of charge within 30 days.`,
          "If we change this policy, we publish the current version on this page.",
        ],
      },
    ],
  },
};
