import "./navigationBar.css";
import Logo from "../../assets/giigLogoProgrammable.svg?react";
import { Link } from "react-router-dom";

export type NavigationBarItem = {
    label: string;
    href: string;
    external?: boolean;
}

type NavigationBarProps = {
    items: NavigationBarItem[];
}

export default function NavigationBar({ items }: NavigationBarProps) {
    return (
        <nav className="menu-bar">
            <ul className="menu-items">
                <li key="logo" className="menu-item">
                    <a href={"/"}>
                        <Logo width="auto"/>
                    </a>
                </li>
                {items.map((item) => (
                    <li key={item.href} className="menu-item">
                        {item.external ? (
                            <a
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noreferrer" : undefined}
                            >
                                {item.label}
                            </a>
                        ) : (
                            <Link to={item.href}>{item.label}</Link>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
}