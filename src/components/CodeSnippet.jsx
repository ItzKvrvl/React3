import React from "react";

function CodeSnippet({title, language}){

    const code = `function hello() {\n  console.log("Hello World");\n}`;

    return(
        <>
            <h1 className="heading">{title}</h1>
            <p className="labels">{language}</p>

            <pre>
                <code>
                    {code}
                </code>
            </pre>
        </>
    );
}

export default CodeSnippet;