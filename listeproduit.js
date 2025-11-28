import React, { Component } from "react";
import Produit from "./produits";

class ListeProduits extends Component {
  render() {
    return (
      <ul>
        {this.props.produits.map((p) => (
          <Produit 
            key={p.id} 
            produit={p} 
            supprimerProduit={this.props.supprimerProduit} 
            modifierProduit={this.props.modifierProduit}
          />
        ))}
      </ul>
    );
  }
}

export default ListeProduits;

