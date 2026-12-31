/** Los pacientes de la terapeuta. Todos inventados. */
export interface MyPatient {
  name: string;
  city: string;
  agency: string;
  period: string;
  isNew?: boolean;
}

export const myPatients: readonly MyPatient[] = [
  {
    name: 'Alvarado, Rosalind',
    city: 'Pasadena, CA',
    agency: 'Harbor Home Health',
    period: '12/07/26 to 02/04/27',
  },
  {
    name: 'Castell, Iris',
    city: 'Burbank, CA',
    agency: 'Alder Home Care',
    period: '12/08/26 to 02/05/27',
  },
  {
    name: 'Okonjo, Tobias',
    city: 'Altadena, CA',
    agency: 'Harbor Home Health',
    period: '10/14/26 to 12/12/26',
  },
  {
    name: 'Petrov, Anton',
    city: 'Glendale, CA',
    agency: 'Brightwell at Home',
    period: '11/20/26 to 01/18/27',
  },
  {
    name: 'Linden, Marta',
    city: 'Pasadena, CA',
    agency: 'Alder Home Care',
    period: '11/30/26 to 01/28/27',
  },
  {
    name: 'Whitlow, June',
    city: 'Arcadia, CA',
    agency: 'Brightwell at Home',
    period: '12/01/26 to 01/29/27',
  },
];

/** El paciente que llega con el facesheet de muestra */
export const referred: MyPatient = {
  name: 'Nava, Luis',
  city: 'Long Beach, CA',
  agency: 'Harbor Home Health',
  period: '12/10/26 to 02/07/27',
  isNew: true,
};
