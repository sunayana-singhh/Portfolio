import React from 'react'

export const Button = ({ text, className, id }) => {
    return (
        <a href="#projects" className={`${className ?? ''} cta-wrapper`} id={id}>
            <div className="cta-button group">
                <div className="bg-circle" />
                <p className="text">{text ?? 'See my Work'}</p>
                <div className="arrow-wrapper">
                    <img src="/images/arrow-down.svg" alt="arrow" />
                </div>
            </div>
        </a>
    )
}

export default Button
