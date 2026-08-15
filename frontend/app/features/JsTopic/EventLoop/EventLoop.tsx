import Square from '@/shared/Square/Square';
import React from 'react';
import styles from './EventLoop.module.css';
import Image from 'next/image';
import Flex from '@/shared/Flex/Flex';
import Circle from '@/shared/Circle/Circle';
import stylesTypography from '@/shared/styles/typography.module.css';

const EventLoop: React.FC = () => {
  return (
    <div>
      <Flex orientation="row">
        <Image
          src="/img/js/EventLoop1.png"
          alt="синхронный код"
          width={740}
          height={200}
        />
        <Square width="100%">
          <Flex flexDirection="column">
            <Flex flexDirection="row">
              <Circle width={20} height={20}>
                <span className={stylesTypography.accentText}>1</span>
              </Circle>
              <span className={stylesTypography.accentText}>
                Синхронный код
              </span>
            </Flex>
            <Flex flexDirection="column">
              <Flex flexDirection="row">
                <Circle width={20} height={20}>
                  <span className={stylesTypography.accentText}>2</span>
                </Circle>
                <span className={stylesTypography.accentText}>
                  Асинхронный код:
                </span>
              </Flex>
              <span style={{ textAlign: 'center' }}>
                Мы объявляем все наши переменные и проделываем с ними какие-то
                операции. Все синхронные операции будут выполняться как только
                интерпретатор дойдет до них
              </span>
            </Flex>
          </Flex>
        </Square>
      </Flex>

      <Image
        src="/img/js/EventLoop2.png"
        alt="синхронный код"
        width={1200}
        height={350}
      />
      <Image
        src="/img/js/EventLoop3.png"
        alt="синхронный код"
        width={1200}
        height={350}
      />
      <Image
        src="/img/js/EventLoop4.png"
        alt="синхронный код"
        width={1200}
        height={350}
      />
      <Square>
        <ul>
          <li>
            <b>Движок JavaScript</b> — компонент, который выполняет код
            JavaScript и обеспечивает доступ к Web API, стеку (stack) и куче
            (heap).
          </li>
          <li>
            <b>Стек</b> — это место, куда попадает наш код, выполняющийся по
            принципу LIFO (последним вошёл и первым вышел).
            <br />
            Стек определяет порядок выполнения кода и хранит локальные
            переменные. Для переменных ссылочного типа на стеке хранится только
            указатель на данные в куче. Когда функция вызывает другую функцию,
            контекст первой добавляется в стек, и выполнение передаётся
            следующей. Когда выполнение завершается, контекст извлекается из
            стека, и код продолжает выполнение с предыдущей функции.
          </li>
          <li>
            <b>Куча</b> — это область памяти, в которой хранятся ссылочные типы
            данных.
          </li>
          <li>
            <b>Web API</b> — это интерфейсы браузера, такие как fetch(), таймеры
            и другие функции.
          </li>
          <li>
            <b>Очереди задач</b> — место, где накапливаются задачи,
            соответствующие различным событиям пользовательского интерфейса и
            событиям, инициированным Web API. Например, результат выполнения
            fetch.
          </li>
        </ul>
      </Square>
      <ol className={styles.list}>
        <li>
          <strong>Выполнение задач или кода в стеке:</strong> прежде всего цикл
          событий ждёт, пока стек вызовов не станет пустым.
        </li>
        <li>
          <strong>Проверка очереди событий:</strong> как только стек вызовов
          опустошён, цикл событий начинает проверять очереди событий. В
          браузерах существует несколько очередей для разных типов задач, таких
          как макрозадачи и микрозадачи.
        </li>
        <li>
          <strong>Выбор задачи из очереди:</strong> специальный механизм в
          браузере определяет, какую задачу из очереди следует выполнить
          следующей. При выполнении задачи она удаляется из очереди, и код
          обработки помещается на стек.{' '}
          <ul>
            <li>
              <strong>Выполнение микрозадач:</strong> цикл событий обработает
              все микрозадачи до того, как перейдёт к следующей макрозадаче в
              очереди. После этого шага очередь микрозадач станет пустой;
            </li>
            <li>
              <strong>Переход к следующей макрозадаче:</strong> после того как
              все микрозадачи выполнены, цикл событий возвращается к выбору и
              запуску следующей макрозадачи из очереди. Стоит заметить, что,
              если в процессе выполнения макрозадачи возникают микрозадачи, они
              получают приоритет. Только после обработки всех микрозадач будет
              взята в работу одна следующая макрозадача.
            </li>
          </ul>
        </li>
        <li>
          <strong>Повторение цикла</strong> – бесконечное выполнение шагов цикла
          событий. Цикл событий постоянно следит за стеком и очередью событий,
          обеспечивая эффективное выполнение задач.
        </li>
      </ol>
    </div>
  );
};

export default EventLoop;
