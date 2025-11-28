import React, { Component } from "react";
import axios from "axios";

import './style.css'

import FormulaireProduit from "./formulaire";
import ListeProduits from "./listeproduit";
import TotalProduits from "./totaleproduit";


class App5 extends Component {
  constructor(props) {
    super(props);

    this.state = {
      produits: []
    };
  }

  componentDidMount() {
    axios.get("http://localhost:3001/produits")
      .then(res => {
        this.setState({ produits: res.data });
      })
      .catch(err => console.error(err));
  }

  ajouterProduit = (nom, prix) => {
    const nouveau = {
      nom: nom,
      prix: parseFloat(prix)
    };

    axios.post("http://localhost:3001/produits", nouveau)
      .then(res => {
        this.setState({
          produits: [...this.state.produits, res.data]
        });
      })
      .catch(err => console.error(err));
  };

  supprimerProduit = (id) => {
    axios.delete(`http://localhost:3001/produits/${id}`)
      .then(() => {
        this.setState({
          produits: this.state.produits.filter(p => p.id !== id)
        });
      })
      .catch(err => console.error(err));
  };

  modifierProduit = (id, nom, prix) => {
    const updated = { id, nom, prix: parseFloat(prix) };
    axios.put(`http://localhost:3001/produits/${id}`, updated)
      .then(res => {
        this.setState(prev => ({
          produits: prev.produits.map(p => p.id === id ? res.data : p)
        }));
      })
      .catch(err => console.error(err));
  };

  render() {
    return (
      <div className="core-container">
        <h1>Gestion des produits </h1>

        <FormulaireProduit ajouterProduit={this.ajouterProduit} />

        <ListeProduits 
          produits={this.state.produits} 
          supprimerProduit={this.supprimerProduit}
          modifierProduit={this.modifierProduit}
        />

        <TotalProduits produits={this.state.produits} />
        
      </div>
    );
  }
}

export default App5;
