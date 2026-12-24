// Lecture Knowledge Base: SE3040, React.
// Every fact comes from the lecture-slide questions in the bank for topic af_react.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_react',
  module: 'SE3040',
  lectures: 'React',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['props'],
  categories: {
    hook: { name: 'React hook', label: 'React hook', plural: 'React hooks', article: 'a' },
    block: { name: 'React building block', label: 'React building block or tool', plural: 'React building blocks or tools', article: 'a' },
    rtk: { name: 'Redux Toolkit feature', label: 'feature of Redux Toolkit', plural: 'features of Redux Toolkit', article: 'a' },
    share: { name: 'Way to share state', label: 'way to share or manage state', plural: 'ways to share or manage state', article: 'a' },
    render: { name: 'Rendering approach', label: 'rendering approach', plural: 'rendering approaches', article: 'a' },
    r18: { name: 'React 18 feature', label: 'React 18 feature', plural: 'React 18 features', article: 'a' },
  },
  concepts: [
    c('useeffect', 'useEffect', 'hook', null, 'With an empty dependency array it runs only once, after the first render.', 'p3,d0'),
    c('usestate', 'useState', 'hook', null, null, 'p3'),
    c('uselayout', 'useLayoutEffect', 'hook', null, null, 'd0'),
    c('usetransition', 'useTransition', 'hook', null, 'It marks an update as non-urgent.', 'p7'),
    c('vdom', 'Virtual DOM', 'block', null, 'It is a lightweight JavaScript copy of the real DOM.', 'p0'),
    c('jsx', 'JSX', 'block', null, 'It uses className instead of class.', 'p2'),
    c('webpack', 'Webpack', 'block', null, 'It combines files into fewer optimized bundles.', 'd1'),
    c('createslice', 'createSlice', 'rtk', null, 'It combines state, reducers and actions.', 'p9'),
    c('immer', 'Immer', 'rtk', null, 'It lets you write update code that looks like mutation.', 'p9'),
    c('devtools', 'Redux DevTools', 'rtk', null, null, 'p9'),
    c('context', 'Context API', 'share', null, 'It suits simple, rarely changing global values such as a theme.', 'p4'),
    c('rtk_tool', 'Redux Toolkit', 'share', null, null, 'p4'),
    c('drilling', 'Prop drilling', 'share', null, null, 'p4'),
    c('lifting', 'Lifting state up', 'share', null, 'The closest common parent holds the shared state.', 'p5'),
    c('ssr', 'Server-side rendering', 'render', null, 'It sends ready HTML, which helps SEO and the first page.', 'd2'),
    c('csr', 'Client-side rendering', 'render', null, null, 'd2'),
    c('suspense', 'Suspense', 'r18', null, 'It shows a fallback UI while waiting.', 'p7'),
    c('concurrent', 'Concurrent rendering', 'r18', null, 'It can pause a long update for urgent ones.', 'p7'),
  ],
};
