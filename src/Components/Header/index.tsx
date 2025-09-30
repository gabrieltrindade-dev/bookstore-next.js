"use client";

import { usePathname } from "next/navigation";
import styles from "./index.module.css";
import logo from "../../assets/Logo.png";
import pessoa from "../../assets/Icon.png";
import carrinho from "../../assets/carrinho.png";
import Link from "next/link";

export default function Header() {
    return (
        <header className={styles.header}>
            <nav className={styles.links}>
                <Link href="/"> <img src={(logo as any).src} alt="Logo" /> </Link>
                <div className={styles.icones}>
                    <Link href="/Login" className={styles.btnPessoa}> <img src={(pessoa as any).src} alt="Icone pessoa" /> </Link>
                    <Link href="/Cart" className={styles.btnCarrinho}> <img src={(carrinho as any).src} alt="Icone carrinho" /> </Link>
                </div>
            </nav>
        </header>
    );
}