const studies = [
  {
    file: "three-wheat-cultivars",
    title: "Comprehensive study of three wheat cultivars subjected to drought",
    authors: "Dilyana Doneva, Violeta Peeva, Svetlana Misheva, Katelina Prokopova, Gabriella Szalai, Magda Pal, Aleksander Angelov, Vladimir Aleksandrov",
    en: [
      "The study combines physiological and biophysical measurements with metabolomic profiling to examine drought responses in the winter wheat cultivar Enola and the spring wheat cultivars Pirkadat and Virradat. Two-week-old seedlings underwent seven days of water withholding followed by five days of rehydration.",
      "Under the tested conditions, Virradat showed the highest drought tolerance. Pirkadat maintained growth and development despite reduced photochemical efficiency, while Enola was affected by drought but recovered well. The findings indicate that the three cultivars employ different strategies to cope with water limitation."
    ],
    bg: [
      "Изследването съчетава физиологични и биофизични измервания с метаболомно профилиране, за да проследи реакциите към засушаване при зимния сорт пшеница Енола и пролетните сортове Pirkadat и Virradat. Двуседмични растения са подложени на седем дни спиране на поливането, последвани от пет дни рехидратация.",
      "При изследваните условия Virradat показва най-висока толерантност към засушаване. Pirkadat запазва растежа и развитието си въпреки понижената фотохимична ефективност, а Енола е засегната от засушаването, но се възстановява добре. Резултатите показват различни стратегии за справяне с водния дефицит при трите сорта."
    ]
  },
  {
    file: "two-wheat-varieties",
    title: "Insight into photochemical and physiological traits of two wheat varieties under water deficit",
    authors: "Violeta Peeva, Dilyana Doneva, Svetlana Misheva, Katelina Prokopova, Alexander Angelov, Vladimir Aleksandrov",
    en: [
      "The study investigates the contrasting drought responses of the Bulgarian winter wheat cultivars Katya and Zora. Chlorophyll fluorescence, including OJIP transients, thermoluminescence and physiological measurements were used to assess plants after seven days of drought and five days of rehydration.",
      "The sensitive cultivar Zora showed progressive reaction-centre inactivation, antenna overloading and reduced electron transport probability beyond QA. Katya maintained reaction-centre density, balanced energy partitioning, preserved chlorophyll and stable charge-recombination energetics. Differences were particularly evident during recovery, suggesting that performance after rehydration may be a more informative selection criterion than survival during stress alone."
    ],
    bg: [
      "Изследването проследява различните реакции към засушаване при българските сортове зимна пшеница Катя и Зора. Чрез хлорофилна флуоресценция, включително OJIP транзиенти, термолуминесценция и физиологични измервания са оценени растения след седем дни засушаване и пет дни рехидратация.",
      "Чувствителният сорт Зора показва прогресивно инактивиране на реакционните центрове, претоварване на антените и понижена вероятност за електронен транспорт след QA. Катя запазва плътността на реакционните центрове, балансираното разпределение на енергията, хлорофилното съдържание и стабилната енергетика на рекомбинацията на зарядите. Различията са особено отчетливи при възстановяването, което предполага, че състоянието след рехидратация може да бъде по-информативен селекционен критерий от оцеляването по време на стрес само по себе си."
    ]
  }
];

export function FunBio2({ lang }: { lang: "en" | "bg" }) {
  const en = lang === "en";
  return <article className="conference-event" id="funbio2-2026" aria-labelledby="funbio2-title">
    <div className="conference-copy conference-event-heading">
      <p className="eyebrow">FunBio2 · 2026 · {en ? "Two poster presentations" : "Две постерни представяния"}</p>
      <h3 id="funbio2-title">{en ? "Second International Conference on Functional Biology" : "Втора международна конференция по функционална биология"}</h3>
      <p className="conference-date">{en ? "16–18 September 2026 · Varna, Bulgaria" : "16–18 септември 2026 г. · Варна, България"}</p>
      <p>{en ? 'International House of Scientists “Frédéric Joliot-Curie”, St. Constantine and Helena Resort.' : 'Международен дом на учените „Фредерик Жолио-Кюри“, к.к. „Св. св. Константин и Елена“.'}</p>
      <p>{en ? "Organized by the Institute of Plant Physiology and Genetics, BAS, in collaboration with the Section of Plant Physiology and Biochemistry of the Union of Scientists in Bulgaria." : "Организирана от Института по физиология на растенията и генетика, БАН, съвместно със секция „Физиология и биохимия на растенията“ към Съюза на учените в България."}</p>
      <p className="conference-representatives"><strong>{en ? "PSAM-Group representatives" : "Представители на PSAM-Group"}</strong><br/>{en ? "Assistant Professor Dilyana Doneva, PhD · Assistant Professor Violeta Peeva, PhD" : "Гл. ас. д-р Диляна Донева · Гл. ас. д-р Виолета Пеева"}</p>
      <div className="conference-actions"><a href="https://funbio.bio21.bas.bg/" target="_blank" rel="noreferrer">{en ? "About the conference ↗" : "За конференцията ↗"}</a></div>
    </div>
    <section className="conference-gallery" aria-labelledby="funbio2-gallery-title">
      <h4 id="funbio2-gallery-title">{en ? "Moments from the conference" : "Моменти от конференцията"}</h4>
      <div className="conference-gallery-grid">
        {[1, 2].map(n => <figure key={n}>
          <a href={`/conferences/funbio2-2026/poster-session-${n}.jpg`} target="_blank" rel="noreferrer" aria-label={(en ? "Open photo in full size: " : "Отвори снимката в пълен размер: ") + n}>
            <img src={`/conferences/funbio2-2026/poster-session-${n}.jpg`} width="2048" height="1536" loading="lazy" decoding="async" alt={en ? `Poster session at FunBio2 — photo ${n}` : `Постерна сесия на FunBio2 — снимка ${n}`}/>
          </a>
          <figcaption>{en ? "Poster session · View full size ↗" : "Постерна сесия · Виж в пълен размер ↗"}</figcaption>
        </figure>)}
      </div>
    </section>
    {studies.map((study, i) => {
      const base = `/conferences/funbio2-2026/${study.file}`;
      return <div className="conference-card conference-event-poster" key={study.file}>
        <a className="conference-poster" href={`${base}.pdf`} target="_blank" rel="noreferrer" aria-label={(en ? "View poster: " : "Преглед на постера: ") + study.title + " (PDF)"}>
          <img src={`${base}.jpg`} width="790" height="1100" loading="lazy" alt={study.title}/>
          <span>{en ? "View poster · PDF ↗" : "Преглед на постера · PDF ↗"}</span>
        </a>
        <div className="conference-copy conference-study">
          <span className="pub-type">{en ? "Poster" : "Постер"} 0{i + 1}</span>
          <h4 lang="en">{study.title}</h4>
          <p className="conference-authors" lang="en">{study.authors}</p>
          <details>
            <summary>{en ? "Research summary" : "Резюме на изследването"}</summary>
            {study[lang].map(p => <p key={p}>{p}</p>)}
            <p className="conference-note">{en ? "Summary prepared from the poster. Supported by the Bulgarian National Science Fund, project КП-06-Н81/1." : "Резюмето е изготвено по постера. Изследването е подкрепено от Фонд „Научни изследвания“, проект КП-06-Н81/1."}</p>
          </details>
          <div className="conference-actions"><a href={`${base}.pdf`} download>{en ? "Download poster (PDF) ↓" : "Изтегли постера (PDF) ↓"}</a></div>
        </div>
      </div>;
    })}
  </article>;
}
