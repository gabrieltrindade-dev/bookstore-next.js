"use client";

import React, { useEffect } from "react";
import styles from "./page.module.css";
import carrinhoIcon from "../../assets/carrinho.png";
import lixeiraIcon from "../../assets/lixeira.png";
import useCartStore from "../../stores/CartStore";
import CardLivro from "../../Components/CardLivro";
import { isAuthenticated } from "../../Services/useService";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";

export default function Cart() {
  const { cart, removeFromCart } = useCartStore();

  const router = useRouter();
  const { authenticated, checked } = useAuth();

  useEffect(() => {
    if (!checked) return;
    if (!authenticated) {
      alert("Você precisa estar logado para acessar o carrinho.");
      router.push("/");
    }
  }, [authenticated, checked, router]);

  const removerDoCarrinho = (e: React.MouseEvent, idLivro: number) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromCart(idLivro);
  };

  const calcularTotal = () => {
    return cart
      .reduce((total, livro) => total + livro.preco, 0)
      .toFixed(2)
      .replace(".", ",");
  };

  return (
    <div className={styles.main}>
      <div className={styles.headerCart}>
        <h1 className={styles.tituloCart}>
          <img
            src={(carrinhoIcon as any).src}
            alt="Ícone de carrinho"
            className={styles.carrinhoIcon}
          />
          Meu Carrinho
        </h1>
      </div>

      <div className={styles.conteudo}>
        {cart.length > 0 ? (
          <>
            <h2 className={styles.subtitulo}>Livros no Carrinho</h2>
            <div className={styles.listaLivros}>
              {cart.map((livro) => (
                <CardLivro key={livro.id} livro={livro}>
                  <button
                    onClick={(e) => removerDoCarrinho(e, livro.id)}
                    className={styles.botaoRemover}
                  >
                    <img
                      src={(lixeiraIcon as any).src}
                      alt="Remover livro"
                      className={styles.lixeiraIcon}
                    />
                  </button>
                </CardLivro>
              ))}
            </div>

            <div className={styles.resumoCompra}>
              <p className={styles.valorTotal}>Total: R$ {calcularTotal()}</p>
              <button className={styles.botaoComprar}>Comprar</button>
            </div>
          </>
        ) : (
          <p className={styles.mensagemVazio}>Seu carrinho está vazio.</p>
        )}
      </div>
    </div>
  );
}
