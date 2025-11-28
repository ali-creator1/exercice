import React, { Component } from "react";

class TotalProduits extends Component {
  render() {
    const total = this.props.produits.length;
    const somme = this.props.produits.reduce((acc, p) => acc + p.prix, 0);

    return (
      <div>
        <h3>Total produits : {total}</h3>
        <h3>Somme totale : {somme} DH</h3>
      </div>
    );
  }
}

export default TotalProduits;
