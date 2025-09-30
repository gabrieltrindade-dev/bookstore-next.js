"use client";

import styles from "./index.module.css";
import Link from "next/link";

interface Livro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  preco: number;
  sinopse: string;
  capa: string;
}

interface CardLivroProps {
  livro: Livro;
  children?: React.ReactNode;
}

export default function CardLivro({ livro, children }: CardLivroProps) {

  return (
    <Link key={livro.id} href={`/Products/${livro.id}`} className={styles.cardLivro}>
      {children}
      <div className={styles.cardContent}>
  <img src={typeof livro.capa === 'string' ? livro.capa : (livro.capa as any).src || ''} alt={`Capa do livro ${livro.titulo}`} className={styles.capaLivro} />
        <h3 className={styles.tituloLivro}>{livro.titulo}</h3>
        <div className={styles.infoLivro}>
          <p className={styles.autorLivro}>{livro.autor}</p>
          <p className={styles.precoLivro}>R$ {livro.preco.toFixed(2).replace(".", ",")}</p>
        </div>
      </div>
    </Link>
  );
}