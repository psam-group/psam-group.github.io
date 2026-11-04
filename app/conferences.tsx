import { FunBio2 } from "./funbio2";
const poster = "/conferences/funbio1-2025/wheat-drought-poster.pdf";

export function Conferences({ lang }: { lang: "en" | "bg" }) {
  const en = lang === "en";
  return <section className="conferences" id="conferences" aria-labelledby="conferences-title">
    <div className="publications-head">
      <p className="eyebrow">{en ? "Scientific conferences" : "Научни конференции"}</p>
      <h2 id="conferences-title">{en ? "Sharing our research." : "Споделяме нашите изследвания."}</h2>
      <p>{en ? "Our contributions to scientific meetings — presentations, posters and research exchange." : "Нашите участия в научни форуми — доклади, постери и обмен на изследователски опит."}</p>
    </div>
    <FunBio2 lang={lang}/>
    <article className="conference-card">
      <a className="conference-poster" href={poster} target="_blank" rel="noreferrer" aria-label={en ? "View the wheat drought poster (PDF)" : "Преглед на постера за засушаване при пшеница (PDF)"}>
        <img src="/conferences/funbio1-2025/poster-preview.jpg" width="778" height="1000" loading="lazy" alt={en ? "Poster: Different responses to drought in tolerant and sensitive wheat varieties: a comparative analysis" : "Постер: Сравнителен анализ на реакциите към засушаване при толерантен и чувствителен сорт пшеница"}/>
        <span>{en ? "View poster · PDF ↗" : "Преглед на постера · PDF ↗"}</span>
      </a>
      <div className="conference-copy">
        <p className="eyebrow">FunBio1 · 2025 · {en ? "Poster presentation" : "Постерно представяне"}</p>
        <h3>{en ? "First International Conference on Functional Biology" : "Първа международна конференция по функционална биология"}</h3>
        <p className="conference-date">{en ? "10–12 September 2025 · Varna, Bulgaria" : "10–12 септември 2025 г. · Варна, България"}</p>
        <p>{en ? 'International House of Scientists “Frédéric Joliot-Curie”, St. Constantine and Helena Resort.' : 'Международен дом на учените „Фредерик Жолио-Кюри“, к.к. „Св. св. Константин и Елена“.'}</p>
        <p>{en ? "Organized by the Institute of Plant Physiology and Genetics, BAS, in partnership with the Section of Plant Physiology and Biochemistry of the Union of Scientists in Bulgaria, marking the Institute’s 15th anniversary." : "Организирана от Института по физиология на растенията и генетика, БАН, съвместно със секция „Физиология и биохимия на растенията“ към Съюза на учените в България, по повод 15-годишнината на Института."}</p>
        <p className="conference-representatives"><strong>{en ? "PSAM-Group representatives" : "Представители на PSAM-Group"}</strong><br/>{en ? "Assistant Professor Dilyana Doneva, PhD · Assistant Professor Violeta Peeva, PhD" : "Гл. ас. д-р Диляна Донева · Гл. ас. д-р Виолета Пеева"}</p>
        <div className="conference-study">
          <span className="pub-type">{en ? "Presented poster" : "Представен постер"}</span>
          <h4 lang="en">Different responses to drought in tolerant and sensitive wheat varieties: a comparative analysis</h4>
          <p className="conference-authors" lang="en">Vladimir Aleksandrov, Violeta Peeva, Aleksandar Rumenov, Dilyana Doneva-Naseva</p>
          <details>
            <summary>{en ? "Research summary" : "Резюме на изследването"}</summary>
            <p>{en ? "The study compares the physiological and photosynthetic responses of the Bulgarian winter wheat varieties Katya and Zora after seven days of drought and five days of rehydration. Chlorophyll fluorescence, thermoluminescence, chlorophyll content, fresh and dry weight, leaf water content and specific leaf area were assessed." : "Изследването сравнява физиологичните и фотосинтетичните реакции на българските сортове зимна пшеница Катя и Зора след седем дни засушаване и пет дни рехидратация. Оценени са хлорофилната флуоресценция, термолуминесценцията, съдържанието на хлорофил, свежата и сухата маса, водното съдържание на листата и специфичната листна площ."}</p>
            <p>{en ? "Katya showed greater drought tolerance and recovery, with lower water loss and better preservation of chlorophyll and photosynthetic capacity. After rehydration, its physiological, fluorescence and thermoluminescence parameters returned close to baseline levels. Zora showed limited recovery and persistent damage under the tested conditions." : "Катя показва по-висока толерантност към засушаване и по-добро възстановяване, с по-малка загуба на вода и по-добро запазване на хлорофила и фотосинтетичния капацитет. След рехидратация физиологичните, флуоресцентните и термолуминесцентните показатели се възстановяват до стойности, близки до изходните. При Зора възстановяването е ограничено и се запазват увреждания при изследваните условия."}</p>
            <p className="conference-note">{en ? "Summary prepared from the poster. Supported by the Bulgarian National Science Fund, project КП-06-Н81/1." : "Резюмето е изготвено по постера. Изследването е подкрепено от Фонд „Научни изследвания“, проект КП-06-Н81/1."}</p>
          </details>
        </div>
        <div className="conference-actions">
          <a href={poster} download>{en ? "Download poster (PDF) ↓" : "Изтегли постера (PDF) ↓"}</a>
          <a href="https://www.bio21.bas.bg/ippg/en/?p=3346" target="_blank" rel="noreferrer">{en ? "About the conference ↗" : "За конференцията ↗"}</a>
        </div>
      </div>
    </article>
  </section>;
}
