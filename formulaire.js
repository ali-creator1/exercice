import React, { Component } from "react";

class FormulaireProduit extends Component {
  constructor(props) {
    super(props);

    this.state = {
      nom: "",
      prix: ""
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.ajouterProduit(this.state.nom, this.state.prix);
    this.setState({ nom: "", prix: "" });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input 
          type="text" 
          name="nom" 
          placeholder="Nom du produit"
          value={this.state.nom}
          onChange={this.handleChange}
        />

        <input 
          type="number" 
          name="prix" 
          placeholder="Prix"
          value={this.state.prix}
          onChange={this.handleChange}
        />

        <button type="submit">Ajouter</button>
      </form>
    );
  }
}

export default FormulaireProduit;
