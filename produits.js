import React, { Component } from "react";

class Produit extends Component {
  constructor(props) {
    super(props);

    this.state = {
      edit: false,
      nom: props.produit.nom,
      prix: props.produit.prix
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  activerEdition = () => {
    this.setState({ edit: true });
  };

  sauvegarder = () => {
    const { nom, prix } = this.state;
    const { id } = this.props.produit;

    if (!nom || !prix) return;

    this.props.modifierProduit(id, nom, prix);

    this.setState({ edit: false });
  };

  render() {
    const { id } = this.props.produit;
    const { edit, nom, prix } = this.state;

    return (
      <li>
        {edit ? (
          <div>
            <input
              type="text"
              name="nom"
              value={nom}
              onChange={this.handleChange}
            />
            <input
              type="number"
              name="prix"
              value={prix}
              onChange={this.handleChange}
            />
            <button onClick={this.sauvegarder}>Enregistrer</button>
          </div>
        ) : (
          <div>
            {this.props.produit.nom} — {this.props.produit.prix} DH

            <button className="delete-btn" onClick={() => this.props.supprimerProduit(id)}>
              Supprimer
            </button>

            <button className="edit-btn" onClick={this.activerEdition}>
              Modifier
            </button>
          </div>
        )}
      </li>
    );
  }
}

export default Produit;
