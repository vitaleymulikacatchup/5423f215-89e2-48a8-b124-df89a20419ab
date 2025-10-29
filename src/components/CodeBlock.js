import React from 'react';

function CodeBlock({ children, language = 'text' }) {
  const formatCode = (code) => {
    if (language === 'json') {
      return code.replace(
        /"([^"]+)":/g,
        '<span class="text-blue-link">"$1"</span>:'
      ).replace(
        /: "([^"]*)"/g,
        ': <span class="text-green-400">"$1"</span>'
      ).replace(
        /: (\d+)/g,
        ': <span class="text-blue-400">$1</span>'
      ).replace(
        /: (true|false|null)/g,
        ': <span class="text-purple-accent">$1</span>'
      );
    }
    
    if (language === 'bash') {
      return code.replace(
        /(curl|POST|GET|DELETE|PUT)/g,
        '<span class="text-purple-accent">$1</span>'
      ).replace(
        /(-[A-Za-z])/g,
        '<span class="text-blue-link">$1</span>'
      ).replace(
        /'([^']*)'/g,
        '<span class="text-green-400">\"$1\"</span>'
      ).replace(
        /(https?:\/\/[^\s]+)/g,
        '<span class="text-blue-link">$1</span>'
      );
    }
    
    if (language === 'http') {
      return code.replace(
        /(GET|POST|PUT|DELETE|PATCH)/g,
        '<span class="text-purple-accent">$1</span>'
      ).replace(
        /(\{[^}]+\})/g,
        '<span class="text-blue-link">$1</span>'
      );
    }
    
    return code;
  };

  return (
    <div className="code-block syntax-highlight">
      <pre className="text-sm leading-relaxed">
        <code 
          dangerouslySetInnerHTML={{ 
            __html: formatCode(children.trim()) 
          }}
        />
      </pre>
    </div>
  );
}

export default CodeBlock;