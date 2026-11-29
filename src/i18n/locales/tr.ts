import type { Messages } from './en'

const tr: Messages = {
  meta: {
    title: 'Okvir · Hafif çelik ve ALC panelli prefabrik evler',
    description:
      'Hafif çelik taşıyıcı sistemli evler tasarlıyor, üretiyor ve monte ediyoruz. 300 m²’lik bir ev 30 günde monte edilir ve anahtar teslim tamamlanır.',
  },
  ui: {
    skip: 'İçeriğe geç',
    menu: 'Menü',
    home: 'Sayfanın başına',
    mainNav: 'Ana gezinme',
    footerNav: 'Alt bilgi gezinmesi',
    prevModel: 'Önceki model',
    nextModel: 'Sonraki model',
    language: 'Dil',
  },
  brand: { descriptor: 'Prefabrik evler', region: 'Merkezimiz Avusturya’da, tüm Avusturya’da çalışıyoruz' },
  nav: ['Hakkımızda', 'Ne inşa ediyoruz', 'Modeller', 'Nasıl çalışıyoruz', 'Malzemeler', 'İletişim'],
  hero: { lines: ['Eviniz.', 'Daha hızlı.', 'Daha iyi.'], cta: 'Daha fazla bilgi', catalogLabel: 'En yeni katalog', catalogTitle: 'Modeller 2026' },
  about: {
    text: 'Hafif çelik taşıyıcı sistem ve ALC panellerle evler tasarlıyor, üretiyor ve monte ediyoruz. İlk eskizden ve 3D görsellerden mutfağa, banyolara ve cepheye kadar her şeyi biz yapıyor, size oturmaya hazır bir ev teslim ediyoruz.',
    cta: 'Nasıl çalışıyoruz',
    imageAlt: 'Havuzlu modern villa',
  },
  specs: [
    { unit: 'büyüklük', label: 'Deprem dayanımı' },
    { unit: 'm/s', label: 'Rüzgâr dayanımı' },
    { unit: 'saat', label: 'Yangın dayanımı' },
    { unit: 'yıl', label: 'Taşıyıcı sistemin ömrü' },
    { unit: 'gün', label: '300 m²’lik yapının montajı' },
  ],
  buildings: {
    title: 'Ne inşa ediyoruz.',
    items: [
      { label: 'Lüks ve modüler villalar', text: 'Katalogdan hazır bir model seçin ya da tamamen size özel yeni bir model çizelim.', alt: 'İki katlı modern villa' },
      { label: 'Çok konutlu yapılar', text: 'Aynı çelik taşıyıcı sistem üzerinde konut ve apartman binaları, daha kısa inşaat süresiyle.', alt: 'Balkonlu konut binası' },
      { label: 'Anahtar teslim iç mekân', text: 'Zeminler, ölçüye özel mutfaklar, banyolar, kapı ve pencereler. Evi oturmaya hazır teslim ediyoruz.', alt: 'Döşenmiş oturma odası' },
    ],
  },
  why: {
    eyebrow: 'Neden biz?',
    text: 'Galvanizli çelik ve ALC panellerle inşa ediyoruz. Böyle bir ev 8 büyüklüğüne kadar depremlere ve 60 m/s’ye kadar rüzgâra dayanır, 4 saate kadar yangına direnir ve ömrü 100 yıla kadar ulaşır. Montaj kuru ve hızlıdır, şantiyede neredeyse hiç atık oluşmaz.',
    modelsTitle: 'Hazır modeller.',
    modelsNote: 'Kat planı ve fiyat talep üzerine',
    model: 'Model',
  },
  process: {
    title: 'Nasıl çalışıyoruz.',
    steps: [
      { title: 'Konsept', text: 'Arsanızı, bütçenizi ve nasıl yaşadığınızı konuşuruz. İlk ev önerisi buradan doğar.' },
      { title: 'Proje ve 3D görselleştirme', text: 'Kat planlarını ve cepheleri çizer, 3D görselleştirme hazırlarız; böylece evi inşaat başlamadan görürsünüz.' },
      { title: 'Teknik hazırlık', text: 'Mühendisler taşıyıcı sistemi detaylandırır, elemanlar da fabrikada tam olarak projenize göre üretilir.' },
      { title: 'Montaj', text: 'Hazır elemanlar şantiyeye gelir ve kuru yöntemle birleştirilir. 300 m²’lik bir yapıyı 30 günde monte ederiz.' },
      { title: 'Bitiş işleri', text: 'Zeminleri döşer, mutfağı, banyoları ve cepheyi yaparız. Siz anahtarı alır ve taşınırsınız.' },
    ],
  },
  materials: {
    title: 'Malzemeler.',
    intro: 'Taşıyıcı sistemin yanı sıra bir evin ihtiyaç duyduğu her şeyi, çatı kaplamasından banyodaki musluğa kadar tedarik edip monte ediyoruz.',
    groups: [
      { name: 'Çatılar', text: 'Eğimli ve düz çatılar için, çatı kaplaması dahil komple çözümler.', items: ['Eğimli çatılar', 'Düz çatılar', 'Çatı kaplamaları', 'Hafif çelik çatı konstrüksiyonu'] },
      { name: 'Kapı ve pencereler', text: 'İyi sızdırmazlık sağlayan ve ısıyı evin içinde tutan kapı ve pencereler.', items: ['PVC kapı ve pencereler', 'Alüminyum kapı ve pencereler', 'Çelik giriş kapıları', 'Isı yalıtımlı giriş kapıları', 'Sineklikler'] },
      { name: 'Cepheler ve kaplamalar', text: 'Dış cephe kaplamasını istediğiniz görünüme ve evin bulunduğu iklime göre seçiyoruz.', items: ['Lifli çimento levhalar', 'Sandviç paneller', 'Çelik paneller', 'PU dekoratif paneller', 'EPS paneller', 'Dış duvarlar için ALC paneller', 'Döşemeler için ALC paneller'] },
      { name: 'Duvarlar ve zeminler', text: 'Hızlı uygulanan ve bakımı kolay iç kaplamalar ve zeminler.', items: ['İç duvar panelleri', 'Tavan panelleri', 'Laminat parke', 'SPC zemin kaplama', 'Banyolar için su geçirmez zemin'] },
      { name: 'Mutfaklar', text: 'Mekâna özel ölçülerde, dilediğiniz malzemeden tezgâhlı mutfaklar.', items: ['Ölçüye özel mutfaklar', 'Kuvars, akrilik veya mermer tezgâhlar', 'Evyeler ve bataryalar', 'Mutfak dolapları'] },
      { name: 'Banyolar', text: 'Banyoyu duvar fayansından lavabo bataryasına kadar eksiksiz donatıyoruz.', items: ['Seramik fayanslar', 'Vitrifiye ürünler', 'Duş kabinleri ve küvetler', 'Musluklar ve bataryalar'] },
    ],
  },
  construction: {
    eyebrow: 'Taşıyıcı sistem',
    text: 'Duvarları cam yünü ve taş yünüyle dolduruyoruz; böylece ev kışın daha sıcak, yazın daha serin ve daha sessiz olur. Galvanizli çelik paslanmaz ve termitler ona zarar veremez. Elemanlar fabrikadan hazır gelir ve kuru yöntemle monte edilir.',
    imageAlt: 'Gece içeriden aydınlatılmış modern ev',
    cardTitle: 'Model kataloğunu indirin',
  },
  contact: {
    title: 'Talep gönderin.',
    intro: 'Konumu, yaklaşık alanı ve neye ihtiyacınız olduğunu yazın. Elinizde bir eskiz veya proje varsa mesajınızda belirtin.',
    regionLabel: 'Merkez',
    form: {
      name: 'Ad soyad',
      email: 'E-posta',
      phone: 'Telefon',
      location: 'Arsa konumu',
      locationPlaceholder: 'Şehir ve ülke',
      type: 'Ne inşa ediyorsunuz',
      typePlaceholder: 'Seçin',
      area: 'Yaklaşık alan',
      areaPlaceholder: 'örn. 180',
      message: 'Mesaj',
      messagePlaceholder: 'Kat sayısı, süre, özel istekler…',
      submit: 'Talep gönderin',
      note: 'Düğme, talebiniz önceden doldurulmuş şekilde e-posta programınızı açar.',
      fallback: 'E-posta programınız açılmadıysa bize şu adresten yazın:',
      subject: 'Fiyat teklifi talebi',
      modelsGroup: 'Hazır modeller',
    },
    typeOptions: ['Villa', 'Çok konutlu yapı', 'Apartman binası', 'Size özel proje'],
    call: {
      title: 'Başka sorunuz var mı?',
      text: 'Bizi arayın; kısa bir görüşmede arsanızda neler yapılabileceğine birlikte bakalım.',
      cta: 'Bizi arayın',
    },
  },
  footer: {
    line: 'Hafif çelik ve ALC panelli prefabrik evler, anahtar teslim.',
    imageAlt: 'Alacakaranlıkta ahşap cepheli modern ev',
    title: 'Eviniz sizi bekliyor.',
    hint: 'Kaydırmaya devam edin',
  },
}

export default tr
