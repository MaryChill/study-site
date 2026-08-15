import React from 'react';
import Article from '@/entities/Article/Article';
import Section from '@/entities/Section/Section';
import Square from '@/shared/Square/Square';
import stylesTypography from '@/shared/styles/typography.module.css';
import Cycle from '@/features/JsTopic/Cycle/Cycle';
import TasksPull from '@/features/JsTopic/TasksPull/TasksPull';
import EventLoop from '@/features/JsTopic/EventLoop/EventLoop';
const JsTopicPage: React.FC = () => {
  return (
    <Section title="JS">
      <Article title="event loop">
        <EventLoop />
        {/*<span className={stylesTypography.secondaryText}>lifo</span>*/}
        {/*<div style={{ display: 'flex', flexDirection: 'row' }}>*/}
        {/*  <Square height={300} title="call stack"></Square>*/}

        {/*  <Cycle />*/}
        {/*  <div>*/}
        {/*    <Square width={300} height={100} title="web api"></Square>*/}
        {/*    <Square width={300} height={100} title="callback queue"></Square>*/}
        {/*  </div>*/}
        {/*</div>*/}
        {/*<TasksPull />*/}
      </Article>
      {/*<Article title="promise"></Article>*/}
    </Section>
  );
};

export default JsTopicPage;

// dangerouslySetInnerHTML={{ __html: db[slug] }}
{
  /*<Circle height={100} width={100}>*/
}
{
  /*  <span className={stylesTypography.accentText}>event loop</span>*/
}
{
  /*</Circle>*/
}
