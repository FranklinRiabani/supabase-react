import React from "react";

function Usuarios({id, nombre, email, username, edad}){

    return (
        <>
        <div className="card">
            <div className="card-header">
                <h5 className="card-title">{nombre}</h5>
            </div>
            <div className="card-body">
                <p className="card-text">Email: {email}</p>
                <p className="card-text">Username: {username}</p>
                <p className="card-text">Edad: {edad}</p>
            </div>
        </div>
        </>
    );

}
export default Usuarios;
