"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../page.module.css";
import sinalMenor from "../../../assets/sinalmenor.png";
import useCartStore from "../../../stores/CartStore";
import { useDados } from "../../../hooks/useDados";
import { isAuthenticated } from "../../../Services/useService";
import { useAuth } from "../../../hooks/useAuth";

interface Livro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  preco: number;
  sinopse: string;
  capa: string;
}

export default function ProductPage() {
  const pathname = usePathname();
  const id = pathname?.split("/").pop() || "";
  const { data, loading, error } = useDados<{ livros: Livro[] }>("/livros.json");
  const livro = data?.livros.find(l => String(l.id) === id);
  const { addToCart } = useCartStore();
  const { authenticated } = useAuth();

  const handleAddToCart = () => {
    if (!authenticated) {
      alert("Você precisa estar logado para adicionar ao carrinho.");
      return;
    }

    if (livro) {
      addToCart(livro);
      alert(`O livro \"${livro.titulo}\" foi adicionado ao seu carrinho!`);
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }
  if (error) {
    return <div>Ocorreu um erro: {error}</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.main}>
  <Link href="/" className={styles.irHome}>
          <img src={(sinalMenor as any).src} alt="Voltar" className={styles.imagemVoltar} />
          Detalhes do Livro
        </Link>

        <div className={styles.livroLayout}>
          <div className={styles.espaçoCapa}>
            <img
              src={livro?.capa}
              alt={`Capa do livro ${livro?.titulo}`}
              className={styles.capaLivro}
            />
          </div>

          <div className={styles.livroInfo}>
            <div className={styles.infoSection}>
              <h1 className={styles.tituloLivro}>{livro?.titulo}</h1>
              <h2 className={styles.autorLivro}>{livro?.autor}</h2>
            </div>

            <div className={styles.Sinopse}>
              <h3 className={styles.tituloSinopse}>Sinopse</h3>
              <p className={styles.textoSinopse}>{livro?.sinopse}</p>
            </div>
          </div>
        </div>
        <button className={styles.botao} onClick={handleAddToCart}>
          <p className={styles.preçoLivro}>
            R$ {livro?.preco.toFixed(2).replace(".", ",")}
          </p>
          <span className={styles.textoBotao}>Adicionar ao carrinho</span>
        </button>
      </div>
    </div>
  );
}
