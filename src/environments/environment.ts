export const environment = {
    production: false,
    baseApiUrl: 'http://localhost:3000',
    baseApiUrlV1: 'http://25.22.10.244:7004/api/v1',
    // baseApiUrlV1: 'http://pc-franklin:7004/api/v1',
    
    endPoints:{
      post: "/posts",
      comments: "/comments",
      sexo: '/sexo',
      tipoSangre: '/tipo-sangre',
      tipoDocumento: '/tipo-documento',
      estadoCivil: '/estado-civil',
      regimenPension: '/regimen-pension',
      ubigeos: '/ubigeos',

      legajos: '/legajo',
        contratos: "/contratos",

      maestros: "/maestros",
        // personal: "/personal", //Personal Temporal del DbJson
        personas: "/personas", //Personal REAL del API
        oficinas: "/oficinas",
        sedes: "/sedes",
        cargos: "/cargos"
    },
};