# Digital Garden – Beiträge für Sanity (Typ `gardenEntry`)

Aufbau dieser Datei (das Seed-Skript `scripts/seed-garden.mjs` liest sie direkt ein):
- `# Entry N` beginnt einen Beitrag, darunter `slug:`, `stage:` (seedling | budding | evergreen), `connected:` (Slugs verknüpfter Notizen) und optional `id:` (bestehende Sanity-ID; sonst `garden-<slug>`).
- `## title.de`, `## title.en`, `## excerpt.de`, `## excerpt.en`, `## body.de`, `## body.en` sind die Felder.
- Im Body: `###` wird H2, `-` Aufzählung, `>` Zitat.
- Titel max. 100 Zeichen. Beiträge werden als Entwürfe angelegt und im Studio veröffentlicht.
- Der Gedankengang „Von der Sprache zum Code“ ist als Netz angelegt: eine Ausgangsnotiz und zwei Notizen, die nach und nach wachsen und um weitere ergänzt werden.
- Einträge 4–6 sind die überarbeiteten älteren Beiträge (bestehende IDs und Slugs, damit Links erhalten bleiben).

---

# Entry 1

slug: from-language-to-code
stage: seedling
connected: people-learning-to-talk-to-machines, machines-learning-our-language

## title.de
Von der Sprache zum Code

## title.en
From language to code

## excerpt.de
Erst haben Menschen gelernt, in der Sprache der Maschinen zu schreiben. Heute lernen Maschinen unsere Sprache. Ein Gedankengang, der hier nach und nach wächst.

## excerpt.en
First, people learned to write in the language of machines. Today, machines are learning ours. A line of thought that grows here bit by bit.

## body.de

Bevor ich angefangen habe zu programmieren, habe ich lange zwischen Sprachen übersetzt. Am Anfang hat mich überrascht, wie vertraut sich das Programmieren anfühlte. Auch hier nimmt man etwas, das in einem Kopf klar ist, und bringt es in eine Form, die ein anderer verstehen kann. Nur ist dieser andere eine Maschine, und sie verzeiht keine Ungenauigkeit.

Seitdem beschäftigt mich eine Frage: Wer lernt hier eigentlich wessen Sprache?

### Zwei Richtungen

Lange Zeit war die Antwort eindeutig. Menschen mussten sich der Maschine anpassen. Sie stanzten Löcher in Karten, schrieben Folgen aus Nullen und Einsen und später Befehle in eigens dafür erfundenen Sprachen. Jede neue Programmiersprache war ein Versuch, diesen Abstand ein Stück kleiner zu machen. Davon erzählt die erste Notiz in diesem Gedankengang.

Inzwischen hat sich die Richtung umgedreht. Sprachmodelle lernen aus riesigen Mengen menschlicher Texte, wie wir schreiben, fragen und erklären. Man kann einem Computer heute in ganz gewöhnlichen Sätzen sagen, was er tun soll. Wie es dazu kam und warum es so viele Anläufe brauchte, beschreibt die zweite Notiz.

### Was dazwischen liegt

Mich interessiert vor allem der Raum zwischen diesen beiden Richtungen. Eine Maschine, die unsere Sprache scheinbar versteht, nimmt uns die Aufgabe nicht ab, genau zu sagen, was wir meinen. Beim Übersetzen habe ich gelernt, dass die meisten Missverständnisse zwischen den Zeilen entstehen und selten an einem einzelnen Wort hängen.

In der Softwareentwicklung ist es ähnlich. Bevor ich eine Anwendung entwickle, versuche ich zu verstehen, was Menschen in ihrem Arbeitsalltag tatsächlich brauchen und was sie oft gar nicht aussprechen, weil es für sie selbstverständlich ist. Erst danach wird daraus Code.

### Wie dieser Gedankengang wächst

Diese Notiz ist ein Setzling. Ich ergänze sie, wenn ich etwas Neues lese, ausprobiere oder anders sehe als vorher. Als Nächstes möchte ich mich damit beschäftigen, was Sprachmodelle eigentlich „verstehen“, und damit, was sich für Menschen ändert, die beruflich mit Sprache arbeiten.

## body.en

Before I started programming, I spent a long time translating between languages. At first, I was surprised by how familiar programming felt. Here, too, you take something that is clear in one person's head and put it into a form that someone else can understand. Only this someone else is a machine, and it does not forgive imprecision.

Since then, one question has stayed with me: who is actually learning whose language?

### Two directions

For a long time, the answer was clear. People had to adapt to the machine. They punched holes in cards, wrote sequences of zeros and ones, and later commands in languages invented for that purpose. Every new programming language was an attempt to narrow this gap a little. The first note in this line of thought tells that story.

In the meantime, the direction has reversed. Language models learn from vast amounts of human text how we write, ask and explain. Today, you can tell a computer what to do in perfectly ordinary sentences. How this came about, and why it took so many attempts, is the subject of the second note.

### What lies in between

What interests me most is the space between these two directions. A machine that seems to understand our language does not relieve us of the task of saying precisely what we mean. Translating taught me that most misunderstandings arise between the lines and rarely depend on a single word.

Software development is similar. Before I build an application, I try to understand what people really need in their daily work, including what they often leave unsaid because it seems obvious to them. Only then does it become code.

### How this line of thought grows

This note is a seedling. I add to it when I read something new, try something out or see something differently than before. Next, I want to explore what language models actually "understand", and what changes for people who work with language professionally.

---

# Entry 2

slug: people-learning-to-talk-to-machines
stage: seedling
connected: from-language-to-code, machines-learning-our-language

## title.de
Als Menschen lernten, mit Maschinen zu sprechen

## title.en
When people learned to talk to machines

## excerpt.de
Lochkarten, Maschinencode, die ersten Compiler: wie Menschen lernten, Maschinen Anweisungen zu geben, und wie diese Sprache Schritt für Schritt menschlicher wurde.

## excerpt.en
Punched cards, machine code, the first compilers: how people learned to give machines instructions, and how this language became more human step by step.

## body.de

Die ersten Anweisungen an eine Maschine waren Löcher. Anfang des 19. Jahrhunderts steuerte Joseph-Marie Jacquard seine Webstühle mit gelochten Karten. Wo ein Loch war, hob sich ein Faden, wo keines war, blieb er liegen. So ließ sich ein Muster beliebig oft wiederholen. Die Karte war das Programm, auch wenn es dieses Wort noch nicht gab.

### Ein Gedanke, der seiner Zeit voraus war

1843 übersetzte Ada Lovelace einen Aufsatz über die Analytical Engine, eine Rechenmaschine, die Charles Babbage entworfen, aber nie fertig gebaut hatte. Ihre eigenen Anmerkungen zu diesem Text wurden länger als der Text selbst. Darin beschrieb sie Schritt für Schritt, wie die Maschine eine bestimmte Zahlenfolge berechnen könnte. Und sie überlegte, ob eine solche Maschine eines Tages auch mit anderen Symbolen umgehen könnte, zum Beispiel mit Musik.

Dass ausgerechnet eine Übersetzung am Anfang der Geschichte des Programmierens steht, gefällt mir bis heute.

### Von Lochkarten zu Nullen und Einsen

Für die Volkszählung in den USA im Jahr 1890 ließ Herman Hollerith die Daten auf Lochkarten erfassen und maschinell auszählen. Aus seiner Firma ging später IBM hervor.

Mit den ersten elektronischen Rechnern in den 1940er-Jahren wurde die Sprache der Maschine noch knapper. Befehle bestanden aus Zahlen, letztlich aus Nullen und Einsen. Wer programmierte, musste denken wie die Maschine, und ein einziger Fehler machte das Ergebnis unbrauchbar. Konrad Zuse stellte 1941 in Berlin die Z3 fertig und entwarf in den folgenden Jahren mit dem Plankalkül eine der ersten höheren Programmiersprachen. Vollständig veröffentlicht wurde sie erst Jahrzehnte später.

### Die Maschine übersetzt selbst

Einen entscheidenden Schritt machte Grace Hopper. Anfang der 1950er-Jahre entwickelte sie einen der ersten Compiler, ein Programm, das Anweisungen in eine Form übersetzt, die der Rechner ausführen kann. Sie war überzeugt, dass Menschen Programme in einer Sprache schreiben sollten, die Wörtern näher ist als Zahlen. Viele hielten das damals für unmöglich. Ihre Arbeit prägte später COBOL, eine Sprache für Geschäftsanwendungen, die bis heute in Banken und Verwaltungen läuft.

1957 erschien FORTRAN für wissenschaftliche Berechnungen. Von da an wurde jede Generation von Programmiersprachen ein wenig lesbarer. Heute schreibe ich Zeilen, die man fast laut vorlesen kann: Wenn die Person angemeldet ist, zeige ihr das Dashboard.

### Was geblieben ist

So menschlich Programmiersprachen inzwischen aussehen, sie bleiben streng. Ein fehlendes Zeichen, und nichts funktioniert mehr. Die Menschen haben sich weit auf die Maschine zubewegt, die Maschine ein Stück auf uns zu. In der Mitte getroffen haben sie sich lange nicht. Wie die Bewegung in die andere Richtung begann, beschreibt die nächste Notiz.

## body.en

The first instructions given to a machine were holes. At the beginning of the 19th century, Joseph-Marie Jacquard controlled his looms with punched cards. Where there was a hole, a thread was lifted; where there was none, it stayed down. This way, a pattern could be repeated as often as needed. The card was the program, even though the word did not yet exist.

### An idea ahead of its time

In 1843, Ada Lovelace translated an article about the Analytical Engine, a calculating machine that Charles Babbage had designed but never completed. Her own notes on the text grew longer than the text itself. In them, she described step by step how the machine could calculate a particular sequence of numbers. And she wondered whether such a machine might one day handle other symbols too, music for example.

I still like the fact that a translation stands at the beginning of the history of programming.

### From punched cards to zeros and ones

For the 1890 census in the United States, Herman Hollerith had the data recorded on punched cards and tabulated by machine. His company later became part of IBM.

With the first electronic computers in the 1940s, the language of the machine became even more terse. Instructions consisted of numbers, ultimately of zeros and ones. Anyone programming had to think like the machine, and a single mistake made the result useless. In 1941, Konrad Zuse completed the Z3 in Berlin, and in the following years he designed Plankalkül, one of the first high-level programming languages. It was only published in full decades later.

### The machine translates for itself

Grace Hopper took a decisive step. In the early 1950s, she developed one of the first compilers, a program that translates instructions into a form the computer can execute. She was convinced that people should write programs in a language closer to words than to numbers. Many thought this was impossible at the time. Her work later shaped COBOL, a language for business applications that still runs in banks and public administrations today.

FORTRAN followed in 1957 for scientific computing. From then on, each generation of programming languages became a little more readable. Today, I write lines that you can almost read aloud: if the person is logged in, show them the dashboard.

### What has remained

However human programming languages look today, they remain strict. One missing character and nothing works anymore. People moved a long way towards the machine, and the machine a little way towards us. For a long time, they did not meet in the middle. The next note describes how the movement in the other direction began.

---

# Entry 3

slug: machines-learning-our-language
stage: seedling
connected: from-language-to-code, people-learning-to-talk-to-machines

## title.de
Als Maschinen begannen, unsere Sprache zu lernen

## title.en
When machines began to learn our language

## excerpt.de
Von einem Übersetzungsexperiment im Jahr 1954 bis zu heutigen Sprachmodellen: warum es so lange gedauert hat, bis Computer mit menschlicher Sprache umgehen konnten.

## excerpt.en
From a translation experiment in 1954 to today's language models: why it took so long for computers to be able to handle human language.

## body.de

1950 stellte Alan Turing eine Frage, die bis heute nachwirkt. Wenn man sich schriftlich mit einer Maschine unterhält und nicht mehr erkennen kann, ob ein Mensch oder ein Rechner antwortet, könnte man dann sagen, dass sie denkt? Seitdem gilt Sprache als Prüfstein für künstliche Intelligenz.

### Der große Optimismus

Im Januar 1954 führten die Georgetown University und IBM in New York ein Experiment vor. Ein Rechner übersetzte mehr als sechzig russische Sätze ins Englische, auf der Grundlage eines kleinen Wörterbuchs und einer Handvoll Grammatikregeln. Die Beteiligten waren überzeugt, dass die maschinelle Übersetzung in wenigen Jahren gelöst sein würde.

Es kam anders. Sprache ließ sich nicht in Regeln fassen. Fast jedes Wort hat mehrere Bedeutungen, und welche gemeint ist, ergibt sich aus dem Zusammenhang, oft aus Wissen über die Welt, das nirgends im Text steht. 1966 kam ein Bericht im Auftrag der US-Regierung zu dem Schluss, dass maschinelle Übersetzung langsamer, ungenauer und teurer sei als menschliche. Die Förderung brach daraufhin weitgehend ein.

### Eine Maschine, die zuhört

Etwa zur gleichen Zeit stellte Joseph Weizenbaum am MIT das Programm ELIZA vor, das wie ein Gesprächstherapeut antwortete. Es verstand nichts. Es erkannte Schlüsselwörter und formte die Sätze seines Gegenübers zu Rückfragen um. Trotzdem vertrauten Menschen dem Programm Persönliches an.

Weizenbaum, 1923 in Berlin geboren, erschrak darüber. Er wurde zu einem der wichtigsten Kritiker eines unbedachten Vertrauens in Computer. Diese Warnung halte ich heute für wichtiger denn je.

### Aus Regeln werden Wahrscheinlichkeiten

Der Durchbruch kam erst, als man aufhörte, der Maschine Sprache zu erklären, und sie stattdessen aus Beispielen lernen ließ. Um 1990 werteten Forscher bei IBM die zweisprachigen Protokolle des kanadischen Parlaments aus und berechneten, welche Wörter und Wendungen einander in der jeweils anderen Sprache wahrscheinlich entsprechen. Nach diesem statistischen Prinzip arbeitete ab 2006 auch Google Translate.

2016 stellte Google auf neuronale Netze um, 2017 kam DeepL aus Köln hinzu. Die Übersetzungen wurden auf einmal flüssig. In diesen Jahren habe ich selbst als Übersetzerin gearbeitet und die Veränderung aus der Nähe erlebt.

### Sprachmodelle

Ebenfalls 2017 erschien ein Fachaufsatz mit dem Titel „Attention Is All You Need“. Er beschrieb die Transformer-Architektur, auf der heutige Sprachmodelle beruhen. Diese Modelle lernen aus enormen Textmengen, welche Wörter in welchem Zusammenhang aufeinander folgen. Dabei erfassen sie erstaunlich viel von Bedeutung, Tonfall und Kontext. Seit Ende 2022 kann sich jeder in ganz gewöhnlicher Sprache mit ihnen unterhalten.

### Was sie lernen und was nicht

Nach rund siebzig Jahren hat sich die Richtung also umgedreht: Die Maschine lernt unsere Sprache. Ob sie dabei auch versteht, was sie sagt, ist eine offene Frage, auf die ich in einer eigenen Notiz zurückkommen möchte.

Für meine Arbeit ziehe ich daraus eine einfache Konsequenz. Sprachmodelle können viel Arbeit abnehmen, wenn man genau weiß, was man von ihnen erwartet, und ihre Antworten prüft. Weizenbaums Warnung gehört für mich zu jedem KI-Projekt dazu.

## body.en

In 1950, Alan Turing asked a question that still resonates today. If you are having a written conversation with a machine and can no longer tell whether a person or a computer is answering, could you say that it thinks? Ever since, language has been seen as a touchstone for artificial intelligence.

### The great optimism

In January 1954, Georgetown University and IBM demonstrated an experiment in New York. A computer translated more than sixty Russian sentences into English, based on a small dictionary and a handful of grammar rules. Those involved were convinced that machine translation would be solved within a few years.

It turned out differently. Language could not be captured in rules. Almost every word has several meanings, and which one is meant depends on context, often on knowledge about the world that appears nowhere in the text. In 1966, a report commissioned by the US government concluded that machine translation was slower, less accurate and more expensive than human translation. Funding then largely collapsed.

### A machine that listens

Around the same time, Joseph Weizenbaum presented ELIZA at MIT, a program that responded like a psychotherapist. It understood nothing. It recognised keywords and turned the other person's sentences into questions. Even so, people confided personal matters to the program.

Weizenbaum, born in Berlin in 1923, was alarmed by this. He became one of the most important critics of thoughtless trust in computers. I consider this warning more important today than ever.

### From rules to probabilities

The breakthrough only came when people stopped explaining language to the machine and let it learn from examples instead. Around 1990, researchers at IBM analysed the bilingual records of the Canadian parliament and calculated which words and phrases were likely to correspond to each other in the other language. From 2006, Google Translate also worked on this statistical principle.

In 2016, Google switched to neural networks, and in 2017 DeepL from Cologne joined the field. Suddenly, translations sounded fluent. During those years, I was working as a translator myself and experienced the change at close range.

### Language models

Also in 2017, a research paper titled "Attention Is All You Need" was published. It described the transformer architecture on which today's language models are based. These models learn from enormous amounts of text which words follow one another in which context. In doing so, they capture a remarkable amount of meaning, tone and context. Since the end of 2022, anyone can talk to them in ordinary language.

### What they learn and what they don't

After around seventy years, the direction has reversed: the machine is learning our language. Whether it also understands what it says is an open question, one I want to return to in a separate note.

For my work, I draw a simple conclusion from this. Language models can take a lot of work off our hands if we know exactly what we expect from them and check their answers. For me, Weizenbaum's warning belongs in every AI project.

---

# Entry 4

id: ab48e358-147d-45e0-a50a-2f0b64734f82
slug: from-static-page-to-living-architecture
stage: budding
connected: web-development-entry-level, from-static-pages-to-scalable-worlds

## title.de
Wie aus Webseiten Anwendungen wurden

## title.en
How websites became applications

## excerpt.de
Die erste Website hatte weder Datenbank noch Gedächtnis. Ein Rundgang durch die Ideen, die aus Dokumenten Anwendungen gemacht haben: Bausteine, Zustand, Rendering, Daten und Infrastruktur.

## excerpt.en
The first website had neither a database nor a memory. A walk through the ideas that turned documents into applications: components, state, rendering, data and infrastructure.

## body.de

Die erste Website, die Tim Berners-Lee 1991 veröffentlichte, hatte keine Navigation, keine Datenbank und kein Gedächtnis. Sie bestand aus Text und Links. Wer sie aufrief, sah dasselbe wie alle anderen, und die Seite wusste nichts über ihre Besucher.

Heute erwarten wir, dass eine Anwendung weiß, wer wir sind, was wir zuletzt getan haben und was wir sehen dürfen. Dazwischen liegen ein paar Ideen, die ich für das eigentliche Handwerk halte. Die Werkzeuge ändern sich ständig, die Fragen dahinter erstaunlich wenig.

### Nicht alles zweimal bauen

Wer früher eine Website mit zwanzig Seiten pflegte, kopierte Navigation und Fußzeile zwanzigmal. Jede Änderung musste an zwanzig Stellen passieren, und irgendwo vergaß man eine. Daraus entstand ein Grundsatz, der unter dem Kürzel DRY bekannt ist: Don't repeat yourself.

Komponenten sind die Antwort darauf. Ein Button wird einmal gebaut und überall verwendet. Ändert er sich, ändert er sich an einer einzigen Stelle. React hat diesen Gedanken nicht erfunden, ihn aber für sehr viele Entwicklerinnen und Entwickler zur selbstverständlichen Arbeitsweise gemacht.

### Ein Gedächtnis für die Seite

Eine statische Seite erinnert sich an nichts. Sie weiß nicht, ob jemand angemeldet ist oder was im Warenkorb liegt. Diesen Zustand zu verwalten, gehört zu den schwierigsten Aufgaben in einer Anwendung. Die wichtigste Frage dabei lautet: Wo liegt die gültige Fassung einer Information, und wer darf sie ändern? Gibt es fünf Kopien in fünf Komponenten, widersprechen sie sich früher oder später.

### Wann und wo eine Seite entsteht

Lange wurde eine Seite entweder auf dem Server erzeugt oder im Browser zusammengesetzt. Beides hat Vor- und Nachteile. Im Browser wird es flexibel, aber der erste Aufruf dauert länger, und Suchmaschinen sehen anfangs wenig. Vom Server kommt die Seite fertig an, dafür kostet jede Anfrage Rechenzeit. Seiten vorab zu erzeugen, ist am schnellsten, passt aber schlecht zu Inhalten, die sich oft ändern.

Frameworks wie Next.js erlauben heute, das für jeden Teil einer Anwendung einzeln zu entscheiden. Das ist bequem und verlangt zugleich, dass man weiß, warum man sich wie entscheidet.

### Die Daten darunter

Unter jeder Oberfläche liegt eine Datenbank, und von ihr hängt mehr ab, als man sieht. Relationale Datenbanken wie PostgreSQL verlangen eine feste Struktur und belohnen sie mit Verlässlichkeit. Dokumentdatenbanken wie MongoDB sind beweglicher, wenn sich die Form der Daten oft ändert.

Bei Anwendungen mit sensiblen Daten schätze ich besonders, dass sich in PostgreSQL direkt festlegen lässt, wer welche Datensätze sehen darf. Dann gilt die Regel überall, auch wenn im Code einmal etwas übersehen wird.

### Infrastruktur, die man kaum noch sieht

Früher hieß eine Anwendung veröffentlichen, einen Server zu kaufen und ihn selbst zu betreiben. Heute genügt oft ein Klick bei einem Cloud-Anbieter. Das spart viel Zeit, macht aber auch abhängig von Anbietern und ihren Standorten. Für viele Organisationen in Deutschland ist die Frage, wo ihre Daten liegen, keine Nebensache. Deshalb baue ich gerade eigene Infrastruktur in Deutschland auf, auf der Anwendungen betrieben werden können.

### Was bleibt

Next.js wird irgendwann von etwas abgelöst, das wir noch nicht kennen. Die Fragen bleiben: Wo liegt die Wahrheit einer Anwendung? Wann entsteht was? Wer darf was sehen? Wer diese Fragen versteht, kann neue Werkzeuge schnell einordnen.

## body.en

The first website, which Tim Berners-Lee published in 1991, had no navigation, no database and no memory. It consisted of text and links. Anyone who visited it saw the same thing as everyone else, and the page knew nothing about its visitors.

Today, we expect an application to know who we are, what we did last and what we are allowed to see. In between lie a few ideas that I consider the real craft. The tools change constantly; the questions behind them change surprisingly little.

### Don't build everything twice

Anyone who used to maintain a website with twenty pages copied the navigation and footer twenty times. Every change had to be made in twenty places, and somewhere one was forgotten. This gave rise to a principle known by the abbreviation DRY: don't repeat yourself.

Components are the answer. A button is built once and used everywhere. If it changes, it changes in a single place. React did not invent this idea, but it made it the natural way of working for a great many developers.

### A memory for the page

A static page remembers nothing. It does not know whether someone is logged in or what is in the shopping cart. Managing this state is one of the hardest tasks in an application. The most important question is: where does the valid version of a piece of information live, and who may change it? If there are five copies in five components, sooner or later they will contradict each other.

### When and where a page is created

For a long time, a page was either generated on the server or assembled in the browser. Both have advantages and drawbacks. In the browser, things become flexible, but the first load takes longer and search engines initially see little. From the server, the page arrives finished, but every request costs computing time. Generating pages in advance is fastest, but it suits frequently changing content poorly.

Frameworks such as Next.js now let you decide this separately for each part of an application. That is convenient, and at the same time it requires knowing why you decide the way you do.

### The data underneath

Beneath every interface lies a database, and more depends on it than you can see. Relational databases such as PostgreSQL demand a fixed structure and reward it with reliability. Document databases such as MongoDB are more flexible when the shape of the data changes often.

For applications with sensitive data, I particularly value that PostgreSQL lets you define directly who may see which records. Then the rule applies everywhere, even if something is overlooked in the code.

### Infrastructure you hardly see anymore

Publishing an application used to mean buying a server and running it yourself. Today, a click at a cloud provider is often enough. That saves a lot of time, but it also creates dependence on providers and their locations. For many organisations in Germany, where their data is stored is not a side issue. That is why I am currently building my own infrastructure in Germany on which applications can run.

### What remains

Next.js will one day be replaced by something we don't know yet. The questions remain: where does the truth of an application live? When is what created? Who may see what? Anyone who understands these questions can quickly make sense of new tools.

---

# Entry 5

id: 49a516e8-4384-43c7-a813-ae4f68924f11
slug: from-static-pages-to-scalable-worlds
stage: seedling
connected: from-language-to-code, from-static-page-to-living-architecture

## title.de
Wenn das Wissen nie ganz reicht

## title.en
When what you know is never quite enough

## excerpt.de
Über das Gefühl, mit einem Ökosystem nicht Schritt halten zu können, das sich ständig neu erfindet, und warum es hilft, zuerst auf das Problem zu schauen und erst dann auf die Werkzeuge.

## excerpt.en
On the feeling of not being able to keep up with an ecosystem that keeps reinventing itself, and why it helps to look at the problem first and only then at the tools.

## body.de

Am Anfang ist die Reihenfolge überschaubar: HTML für die Struktur, CSS für die Gestaltung, JavaScript, damit die Seite auf etwas reagiert. Die ersten Zeilen, die im Browser sichtbar werden, haben etwas sehr Befriedigendes. Man schreibt etwas, und es ist da.

Dann kommen die Werkzeuge. React, Next.js, TypeScript, Datenbanken, Anmeldung, Hosting, Container. Jedes davon ist sinnvoll, und jedes bringt eigene Begriffe, eigene Dokumentation und eigene Stolperstellen mit. Irgendwann sitzt man zwischen vielen offenen Tabs und fragt sich, ob man das alles wirklich beherrscht oder nur gut darin ist, an der richtigen Stelle nachzulesen.

### Ein bekanntes Gefühl

Dieses Gefühl hat einen Namen: Impostor-Syndrom. Gemeint ist die Sorge, den eigenen Platz nicht verdient zu haben. In der Softwareentwicklung kennen es viele, auch sehr erfahrene Leute.

Mit der Zeit lernt man, es anders zu lesen. Wer an der Grenze seines Wissens arbeitet, spürt diese Grenze. Das ist unangenehm, heißt aber auch, dass man gerade dazulernt.

### Das Problem zuerst

Was mir am meisten hilft, ist der Blick weg von den Werkzeugen. Die wichtigere Frage ist fast nie, welche Bibliothek gerade am elegantesten ist. Sie lautet: Was braucht dieser Ablauf wirklich? Wer arbeitet damit, was geht heute schief, und was muss eine Lösung leisten, damit sie auch in ein paar Jahren noch trägt?

Sind diese Fragen beantwortet, wird die Wahl der Werkzeuge oft fast nebensächlich. Und man kann sich gezielt in das einarbeiten, was man tatsächlich braucht, statt allem gleichzeitig hinterherzulaufen.

### Gründlich statt schnell

Noch nie war es so leicht, mit wenig Aufwand eine funktionierende Anwendung zu bauen. Fertige Bausteine und Cloud-Dienste nehmen viel Arbeit ab, und KI-Werkzeuge schreiben inzwischen ganze Funktionen. Gerade deshalb halte ich Gründlichkeit für wichtiger als Tempo. Code, den man nicht versteht, kann man nicht verantworten.

Das Gefühl, nicht genug zu wissen, wird vermutlich nie ganz verschwinden. Ich nehme es inzwischen als Zeichen, dass ich noch aufmerksam bin.

## body.en

At the beginning, the order is manageable: HTML for structure, CSS for design, JavaScript so the page reacts to something. The first lines that appear in the browser are deeply satisfying. You write something, and there it is.

Then come the tools. React, Next.js, TypeScript, databases, authentication, hosting, containers. Each of them makes sense, and each brings its own terms, its own documentation and its own pitfalls. At some point, you are sitting between dozens of open tabs, wondering whether you really master all this or are just good at looking things up in the right place.

### A familiar feeling

This feeling has a name: impostor syndrome. It describes the worry of not having earned your place. Many people in software development know it, including very experienced ones.

Over time, you learn to read it differently. Anyone working at the edge of their knowledge feels that edge. It is uncomfortable, but it also means you are learning.

### The problem first

What helps me most is looking away from the tools. The more important question is almost never which library is the most elegant right now. It is: what does this process really need? Who works with it, what goes wrong today, and what does a solution have to do so that it still holds up in a few years?

Once these questions are answered, the choice of tools often becomes almost secondary. And you can learn precisely what you actually need instead of chasing everything at once.

### Thorough rather than fast

It has never been easier to build a working application with little effort. Ready-made building blocks and cloud services take a lot of work off your hands, and AI tools now write entire functions. That is exactly why I consider thoroughness more important than speed. You cannot take responsibility for code you don't understand.

The feeling of not knowing enough will probably never disappear completely. I now take it as a sign that I am still paying attention.

---

# Entry 6

id: fdbf789c-2aa4-4a6f-999f-714589e027c7
slug: web-development-entry-level
stage: seedling
connected: from-static-page-to-living-architecture, from-static-pages-to-scalable-worlds

## title.de
Einsteigen in ein Web, das nicht stillsteht

## title.en
Starting out in a web that never stands still

## excerpt.de
Vom Dokument zum Gespräch: wie sich das Web verändert hat und was das für Menschen bedeutet, die heute mit dem Programmieren beginnen.

## excerpt.en
From document to conversation: how the web has changed and what that means for people who start programming today.

## body.de

Die ersten Webseiten erinnerten eher an gedruckte Seiten als an Programme. Sie wurden gesetzt wie ein Dokument, mit Überschriften, Absätzen und Links, und sie warteten darauf, gelesen zu werden. Antworten konnten sie nicht.

### Die Seite beginnt zu reagieren

Mit CSS bekam das Web eine Gestalt, mit JavaScript die Fähigkeit, auf Klicks und Eingaben zu reagieren. Einen echten Einschnitt brachte aber eine Technik, die ab Mitte der 2000er-Jahre unter dem Namen Ajax bekannt wurde: Eine Seite konnte im Hintergrund Daten nachladen, ohne sich komplett neu aufzubauen. Auf einmal fühlte sich das Web weniger wie ein Dokument an und mehr wie ein Gespräch.

### In Bausteinen denken

Frameworks wie React, Vue und Angular haben danach vor allem die Denkweise verändert. Eine Oberfläche ist für sie keine Seite, sondern ein System aus Bausteinen, die sich kombinieren, austauschen und erweitern lassen. Wer heute entwickelt, entwirft eher Strukturen als einzelne Seiten.

Next.js stellt dazu eine Frage, die das Web lange begleitet hat: Wo gehört die Logik hin, auf den Server, in den Browser oder irgendwo dazwischen? Die ehrliche Antwort lautet: Es kommt darauf an, und man sollte wissen, wovon.

### Was das für den Einstieg bedeutet

Wer heute mit dem Programmieren beginnt, lernt nicht mehr nur eine Sprache. Man lernt, in Systemen zu denken: Wie fließen Daten, wer darf was ändern, wie verhält sich eine Anwendung, wenn sie wächst? Das ist anspruchsvoll. Gleichzeitig war es nie leichter, an gutes Wissen zu kommen. Dokumentationen sind frei zugänglich, viele Werkzeuge sind Open Source, und die Community teilt erstaunlich viel.

Ich habe 2022 mit der Softwareentwicklung begonnen, nach Jahren in der Übersetzung. Vieles, was ich dort gelernt habe, hilft mir bis heute: genau lesen, nachfragen und Zusammenhänge verstehen, bevor man etwas überträgt.

### Was bleibt

Die Werkzeuge werden sich weiter verändern. Die Neugier, mit der man an ein neues Problem herangeht, und die Sorgfalt, mit der man es löst, bleiben das eigentliche Handwerk.

## body.en

The first web pages resembled printed pages more than programs. They were typeset like a document, with headings, paragraphs and links, and they waited to be read. They could not answer.

### The page begins to respond

CSS gave the web a shape, JavaScript the ability to react to clicks and input. But a real turning point came with a technique that became known as Ajax from the mid-2000s: a page could load data in the background without rebuilding itself completely. Suddenly, the web felt less like a document and more like a conversation.

### Thinking in building blocks

Frameworks such as React, Vue and Angular then changed above all the way of thinking. For them, an interface is not a page but a system of building blocks that can be combined, swapped and extended. Developers today design structures rather than individual pages.

Next.js adds a question that has accompanied the web for a long time: where does the logic belong, on the server, in the browser or somewhere in between? The honest answer is: it depends, and you should know on what.

### What this means for getting started

Anyone who starts programming today no longer learns just a language. You learn to think in systems: how does data flow, who may change what, how does an application behave as it grows? That is demanding. At the same time, it has never been easier to find good knowledge. Documentation is freely available, many tools are open source, and the community shares a remarkable amount.

I started software development in 2022, after years in translation. Much of what I learned there still helps me today: reading closely, asking questions and understanding connections before transferring anything.

### What remains

The tools will keep changing. The curiosity with which you approach a new problem and the care with which you solve it remain the real craft.
