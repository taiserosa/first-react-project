function Usuario({ nome, idade }) {
    return(
        <div className="usuario">
            <h3>{nome}</h3>
            <h3>{idade} anos</h3>
        </div>
    )
}
export default Usuario;