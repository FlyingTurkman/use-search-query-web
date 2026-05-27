import { Highlight, themes } from "prism-react-renderer"

export default function Code({ children, className }: any) {
    const language = className?.replace('language-', '') || 'tsx'

    return (
        <Highlight
            theme={themes.vsDark}
            code={String(children).trim()}
            language={language}
        >
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre
                    className={className}
                    style={{
                        ...style,
                        padding: '16px',
                        borderRadius: '12px',
                        overflowX: 'auto',
                    }}
                >
                    {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })}>
                            {line.map((token, key) => (
                                <span
                                    key={key}
                                    {...getTokenProps({ token })}
                                />
                            ))}
                        </div>
                    ))}
                </pre>
            )}
        </Highlight>
    )
}