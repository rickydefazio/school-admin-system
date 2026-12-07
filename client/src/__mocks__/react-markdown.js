import React from 'react';

// react-markdown and its unified/remark dependencies ship only as ES modules,
// which Jest (via react-scripts) does not transform inside node_modules.
const ReactMarkdown = ({ children }) => <div>{children}</div>;

export default ReactMarkdown;
