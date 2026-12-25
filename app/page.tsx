import Image from "next/image";
import type { CSSProperties } from "react";
import nastya from "@/assets/nastya.jpg";
import seaEvening from "@/assets/sea-evening.jpg";
import seaSunset from "@/assets/sea-sunset.jpg";
import { Menu } from "@/components/Menu";
import { Questions } from "@/components/Questions";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Sea } from "@/components/Sea";
import { TelegramLink } from "@/components/TelegramLink";
import { audience, FIRST_MESSAGE, nav, telegramUrl } from "@/lib/site";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero__content">
          <header className="header">
            <Menu />
            <nav className="nav" aria-label="Разделы">
              {nav.map(({ href, label }) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </header>
          <div className="hero__text">
            <h1>
              <span className="line">
                <span style={order(0)}>Пространство,</span>
              </span>{" "}
              <span className="line">
                <span style={order(1)}>где можно</span>
              </span>{" "}
              <span className="line line--accent">
                <em style={order(2)}>быть собой</em>
              </span>
            </h1>
            <p className="hero__lead">Психологическое консультирование онлайн</p>
            <div className="hero__action">
              <TelegramLink />
              <p>Онлайн · 55 минут · $25</p>
            </div>
          </div>
        </div>
        <div className="hero__sea">
          <Sea
            photo={seaSunset}
            sizes="(max-width: 820px) 100vw, 50vw"
            preload
          />
        </div>
      </div>

      <main>
        <section id="about" className="about">
          <div className="about__photo" data-reveal="photo">
            <Image
              src={nastya}
              alt="Настя сидит на диване, подперев голову рукой, и улыбается"
              sizes="(max-width: 820px) 100vw, 640px"
              placeholder="blur"
            />
          </div>
          <div className="about__text">
            <h2 data-reveal>
              Привет, <em>я Настя.</em>
            </h2>
            <p data-reveal style={order(1)}>
              Я психолог. Сейчас я заканчиваю второе высшее образование
              в Петербургском институте экзистенциально-гуманистического
              образования и начинаю практику. Сложные случаи разбираю
              с супервизором — психотерапевтом-наставником. По первому
              образованию я журналист.
            </p>
            <p data-reveal style={order(2)}>
              Сама я в терапии около десяти лет. Я пошла учиться на психолога,
              потому что когда-то именно терапия изменила мою жизнь.
            </p>
            <p className="about__promise" data-reveal style={order(3)}>
              Я не могу изменить вашу жизнь за вас, но могу сопроводить вас
              на этом пути.
            </p>
          </div>
        </section>

        <section className="audience">
          <div className="audience__before" data-reveal>
            <p>
              Когда-то мне казалось, что к психологу идут только те, кто глубоко
              ранен, пережил травму или у кого «проблемы».
            </p>
            <p>А на деле оказалось, что это не так.</p>
          </div>
          <h2 data-reveal style={order(1)}>
            Терапия — пространство <em>для всех.</em>
          </h2>
          <ul>
            {audience.map((text, index) => (
              <li key={text} data-reveal="line" style={order(index)}>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="approach" className="approach">
          <div className="approach__text">
            <h2 data-reveal>Как я работаю</h2>
            <p data-reveal style={order(1)}>
              В своей работе я использую инструменты и техники разных
              психологических подходов.
            </p>
            <p data-reveal style={order(2)}>
              Ближе всего мне когнитивно-поведенческая терапия (КПТ) —
              за чёткость методов и убедительную доказательную базу.
            </p>
          </div>
          <div className="approach__sea" data-reveal="curtain">
            <Sea photo={seaEvening} sizes="(max-width: 820px) 100vw, 34vw" />
          </div>
        </section>

        <Questions />
      </main>

      <footer id="contacts" className="contacts">
        <Sea photo={seaEvening} sizes="100vw" />
        <h2 data-reveal>
          Хотите обсудить <em>свой запрос?</em>
        </h2>
        <p data-reveal style={order(1)}>
          Напишите мне — я отвечу на ваши вопросы <br />
          и предложу удобное время для первой встречи.
        </p>
        <div data-reveal style={order(2)}>
          <TelegramLink variant="light" />
          {telegramUrl && (
            <p className="contacts__hint">
              Можно просто: «{FIRST_MESSAGE}». Обычно отвечаю в течение трёх
              часов.
            </p>
          )}
        </div>
      </footer>
      <ScrollReveal />
    </>
  );
}
