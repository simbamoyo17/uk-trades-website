export type ServiceAreaGroup = {
  region: string
  towns: string[]
}

export const serviceAreas: ServiceAreaGroup[] = [
  {
    region: 'West Yorkshire',
    towns: ['Leeds', 'Bradford', 'Wakefield', 'Huddersfield', 'Halifax'],
  },
  {
    region: 'South Yorkshire',
    towns: ['Sheffield', 'Doncaster', 'Barnsley', 'Rotherham'],
  },
  {
    region: 'North Yorkshire',
    towns: ['Harrogate', 'York', 'Ripon', 'Skipton', 'Ilkley'],
  },
  {
    region: 'Greater Manchester',
    towns: ['Manchester', 'Salford', 'Stockport', 'Bolton', 'Oldham'],
  },
  {
    region: 'Nationwide projects',
    towns: ['London', 'Birmingham', 'Edinburgh', 'Bristol', 'Remote PM'],
  },
]
