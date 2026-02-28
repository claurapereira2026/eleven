export interface Player {
  id: number
  name: string
  club: string
  nationality: string
  continent: 'Europe' | 'South America' | 'Africa' | 'North America' | 'Asia' | 'Oceania'
  position: 'GK' | 'DEF' | 'MID' | 'FWD'
  age: number
  shirt: number
  goals: number
}

export const players: Player[] = [
  // Arsenal
  { id: 1, name: 'Bukayo Saka', club: 'Arsenal', nationality: 'English', continent: 'Europe', position: 'FWD', age: 23, shirt: 7, goals: 14 },
  { id: 2, name: 'Kai Havertz', club: 'Arsenal', nationality: 'German', continent: 'Europe', position: 'FWD', age: 25, shirt: 29, goals: 13 },
  { id: 3, name: 'Martin Odegaard', club: 'Arsenal', nationality: 'Norwegian', continent: 'Europe', position: 'MID', age: 26, shirt: 8, goals: 4 },
  { id: 4, name: 'Declan Rice', club: 'Arsenal', nationality: 'English', continent: 'Europe', position: 'MID', age: 26, shirt: 41, goals: 7 },
  { id: 5, name: 'Gabriel Martinelli', club: 'Arsenal', nationality: 'Brazilian', continent: 'South America', position: 'FWD', age: 23, shirt: 11, goals: 8 },
  { id: 6, name: 'David Raya', club: 'Arsenal', nationality: 'Spanish', continent: 'Europe', position: 'GK', age: 29, shirt: 22, goals: 0 },

  // Aston Villa
  { id: 7, name: 'Ollie Watkins', club: 'Aston Villa', nationality: 'English', continent: 'Europe', position: 'FWD', age: 29, shirt: 11, goals: 19 },
  { id: 8, name: 'John McGinn', club: 'Aston Villa', nationality: 'Scottish', continent: 'Europe', position: 'MID', age: 30, shirt: 7, goals: 5 },
  { id: 9, name: 'Leon Bailey', club: 'Aston Villa', nationality: 'Jamaican', continent: 'North America', position: 'FWD', age: 27, shirt: 31, goals: 6 },
  { id: 10, name: 'Emiliano Martinez', club: 'Aston Villa', nationality: 'Argentinian', continent: 'South America', position: 'GK', age: 32, shirt: 1, goals: 0 },
  { id: 11, name: 'Ezri Konsa', club: 'Aston Villa', nationality: 'English', continent: 'Europe', position: 'DEF', age: 27, shirt: 4, goals: 2 },
  { id: 12, name: 'Youri Tielemans', club: 'Aston Villa', nationality: 'Belgian', continent: 'Europe', position: 'MID', age: 27, shirt: 8, goals: 4 },

  // Bournemouth
  { id: 13, name: 'Antoine Semenyo', club: 'Bournemouth', nationality: 'Ghanaian', continent: 'Africa', position: 'FWD', age: 24, shirt: 24, goals: 12 },
  { id: 14, name: 'Evanilson', club: 'Bournemouth', nationality: 'Brazilian', continent: 'South America', position: 'FWD', age: 25, shirt: 9, goals: 10 },
  { id: 15, name: 'Tyler Adams', club: 'Bournemouth', nationality: 'American', continent: 'North America', position: 'MID', age: 25, shirt: 4, goals: 1 },
  { id: 16, name: 'Lewis Cook', club: 'Bournemouth', nationality: 'English', continent: 'Europe', position: 'MID', age: 27, shirt: 16, goals: 2 },
  { id: 17, name: 'Milos Kerkez', club: 'Bournemouth', nationality: 'Hungarian', continent: 'Europe', position: 'DEF', age: 21, shirt: 3, goals: 2 },
  { id: 18, name: 'Kepa Arrizabalaga', club: 'Bournemouth', nationality: 'Spanish', continent: 'Europe', position: 'GK', age: 30, shirt: 1, goals: 0 },

  // Brentford
  { id: 19, name: 'Bryan Mbeumo', club: 'Brentford', nationality: 'Cameroonian', continent: 'Africa', position: 'FWD', age: 25, shirt: 19, goals: 20 },
  { id: 20, name: 'Yoane Wissa', club: 'Brentford', nationality: 'Congolese', continent: 'Africa', position: 'FWD', age: 28, shirt: 11, goals: 12 },
  { id: 21, name: 'Christian Norgaard', club: 'Brentford', nationality: 'Danish', continent: 'Europe', position: 'MID', age: 30, shirt: 6, goals: 3 },
  { id: 22, name: 'Nathan Collins', club: 'Brentford', nationality: 'Irish', continent: 'Europe', position: 'DEF', age: 23, shirt: 4, goals: 2 },
  { id: 23, name: 'Mark Flekken', club: 'Brentford', nationality: 'Dutch', continent: 'Europe', position: 'GK', age: 31, shirt: 1, goals: 0 },
  { id: 24, name: 'Sepp van den Berg', club: 'Brentford', nationality: 'Dutch', continent: 'Europe', position: 'DEF', age: 23, shirt: 2, goals: 1 },

  // Brighton
  { id: 25, name: 'Kaoru Mitoma', club: 'Brighton', nationality: 'Japanese', continent: 'Asia', position: 'FWD', age: 27, shirt: 22, goals: 8 },
  { id: 26, name: 'Joao Pedro', club: 'Brighton', nationality: 'Brazilian', continent: 'South America', position: 'FWD', age: 22, shirt: 9, goals: 11 },
  { id: 27, name: 'Carlos Baleba', club: 'Brighton', nationality: 'Cameroonian', continent: 'Africa', position: 'MID', age: 20, shirt: 28, goals: 2 },
  { id: 28, name: 'Lewis Dunk', club: 'Brighton', nationality: 'English', continent: 'Europe', position: 'DEF', age: 32, shirt: 5, goals: 2 },
  { id: 29, name: 'Bart Verbruggen', club: 'Brighton', nationality: 'Dutch', continent: 'Europe', position: 'GK', age: 22, shirt: 1, goals: 0 },
  { id: 30, name: 'Georginio Rutter', club: 'Brighton', nationality: 'French', continent: 'Europe', position: 'MID', age: 22, shirt: 18, goals: 6 },

  // Chelsea
  { id: 31, name: 'Cole Palmer', club: 'Chelsea', nationality: 'English', continent: 'Europe', position: 'MID', age: 22, shirt: 20, goals: 22 },
  { id: 32, name: 'Nicolas Jackson', club: 'Chelsea', nationality: 'Senegalese', continent: 'Africa', position: 'FWD', age: 23, shirt: 15, goals: 14 },
  { id: 33, name: 'Enzo Fernandez', club: 'Chelsea', nationality: 'Argentinian', continent: 'South America', position: 'MID', age: 24, shirt: 8, goals: 5 },
  { id: 34, name: 'Moises Caicedo', club: 'Chelsea', nationality: 'Ecuadorian', continent: 'South America', position: 'MID', age: 23, shirt: 25, goals: 3 },
  { id: 35, name: 'Pedro Neto', club: 'Chelsea', nationality: 'Portuguese', continent: 'Europe', position: 'FWD', age: 24, shirt: 7, goals: 6 },
  { id: 36, name: 'Robert Sanchez', club: 'Chelsea', nationality: 'Spanish', continent: 'Europe', position: 'GK', age: 27, shirt: 1, goals: 0 },

  // Crystal Palace
  { id: 37, name: 'Eberechi Eze', club: 'Crystal Palace', nationality: 'English', continent: 'Europe', position: 'MID', age: 26, shirt: 10, goals: 11 },
  { id: 38, name: 'Jean-Philippe Mateta', club: 'Crystal Palace', nationality: 'French', continent: 'Europe', position: 'FWD', age: 27, shirt: 14, goals: 16 },
  { id: 39, name: 'Ismaila Sarr', club: 'Crystal Palace', nationality: 'Senegalese', continent: 'Africa', position: 'FWD', age: 26, shirt: 8, goals: 7 },
  { id: 40, name: 'Marc Guehi', club: 'Crystal Palace', nationality: 'English', continent: 'Europe', position: 'DEF', age: 24, shirt: 6, goals: 2 },
  { id: 41, name: 'Daniel Munoz', club: 'Crystal Palace', nationality: 'Colombian', continent: 'South America', position: 'DEF', age: 28, shirt: 2, goals: 3 },
  { id: 42, name: 'Dean Henderson', club: 'Crystal Palace', nationality: 'English', continent: 'Europe', position: 'GK', age: 27, shirt: 1, goals: 0 },

  // Everton
  { id: 43, name: 'Dominic Calvert-Lewin', club: 'Everton', nationality: 'English', continent: 'Europe', position: 'FWD', age: 27, shirt: 9, goals: 8 },
  { id: 44, name: 'Jordan Pickford', club: 'Everton', nationality: 'English', continent: 'Europe', position: 'GK', age: 30, shirt: 1, goals: 0 },
  { id: 45, name: 'Abdoulaye Doucoure', club: 'Everton', nationality: 'French', continent: 'Europe', position: 'MID', age: 31, shirt: 16, goals: 5 },
  { id: 46, name: 'Dwight McNeil', club: 'Everton', nationality: 'English', continent: 'Europe', position: 'MID', age: 24, shirt: 7, goals: 6 },
  { id: 47, name: 'Michael Keane', club: 'Everton', nationality: 'English', continent: 'Europe', position: 'DEF', age: 31, shirt: 5, goals: 1 },
  { id: 48, name: 'Vitaliy Mykolenko', club: 'Everton', nationality: 'Ukrainian', continent: 'Europe', position: 'DEF', age: 25, shirt: 19, goals: 1 },

  // Fulham
  { id: 49, name: 'Raul Jimenez', club: 'Fulham', nationality: 'Mexican', continent: 'North America', position: 'FWD', age: 33, shirt: 9, goals: 8 },
  { id: 50, name: 'Rodrigo Muniz', club: 'Fulham', nationality: 'Brazilian', continent: 'South America', position: 'FWD', age: 23, shirt: 19, goals: 12 },
  { id: 51, name: 'Andreas Pereira', club: 'Fulham', nationality: 'Brazilian', continent: 'South America', position: 'MID', age: 28, shirt: 18, goals: 6 },
  { id: 52, name: 'Antonee Robinson', club: 'Fulham', nationality: 'American', continent: 'North America', position: 'DEF', age: 27, shirt: 33, goals: 2 },
  { id: 53, name: 'Tom Cairney', club: 'Fulham', nationality: 'Scottish', continent: 'Europe', position: 'MID', age: 33, shirt: 10, goals: 3 },
  { id: 54, name: 'Bernd Leno', club: 'Fulham', nationality: 'German', continent: 'Europe', position: 'GK', age: 32, shirt: 1, goals: 0 },

  // Ipswich Town
  { id: 55, name: 'Liam Delap', club: 'Ipswich Town', nationality: 'English', continent: 'Europe', position: 'FWD', age: 21, shirt: 9, goals: 10 },
  { id: 56, name: 'Omari Hutchinson', club: 'Ipswich Town', nationality: 'English', continent: 'Europe', position: 'MID', age: 20, shirt: 10, goals: 7 },
  { id: 57, name: 'Kalvin Phillips', club: 'Ipswich Town', nationality: 'English', continent: 'Europe', position: 'MID', age: 29, shirt: 4, goals: 1 },
  { id: 58, name: 'Sam Morsy', club: 'Ipswich Town', nationality: 'Egyptian', continent: 'Africa', position: 'MID', age: 32, shirt: 5, goals: 2 },
  { id: 59, name: 'Arijanet Muric', club: 'Ipswich Town', nationality: 'Kosovar', continent: 'Europe', position: 'GK', age: 25, shirt: 1, goals: 0 },
  { id: 60, name: 'Conor Chaplin', club: 'Ipswich Town', nationality: 'English', continent: 'Europe', position: 'MID', age: 27, shirt: 22, goals: 4 },

  // Leicester City
  { id: 61, name: 'Jamie Vardy', club: 'Leicester City', nationality: 'English', continent: 'Europe', position: 'FWD', age: 38, shirt: 9, goals: 5 },
  { id: 62, name: 'Stephy Mavididi', club: 'Leicester City', nationality: 'French', continent: 'Europe', position: 'FWD', age: 26, shirt: 11, goals: 7 },
  { id: 63, name: 'Harry Winks', club: 'Leicester City', nationality: 'English', continent: 'Europe', position: 'MID', age: 28, shirt: 8, goals: 2 },
  { id: 64, name: 'Victor Kristiansen', club: 'Leicester City', nationality: 'Danish', continent: 'Europe', position: 'DEF', age: 22, shirt: 3, goals: 1 },
  { id: 65, name: 'Mads Hermansen', club: 'Leicester City', nationality: 'Danish', continent: 'Europe', position: 'GK', age: 24, shirt: 1, goals: 0 },
  { id: 66, name: 'Wilfred Ndidi', club: 'Leicester City', nationality: 'Nigerian', continent: 'Africa', position: 'MID', age: 28, shirt: 25, goals: 1 },

  // Liverpool
  { id: 67, name: 'Mohamed Salah', club: 'Liverpool', nationality: 'Egyptian', continent: 'Africa', position: 'FWD', age: 32, shirt: 11, goals: 24 },
  { id: 68, name: 'Darwin Nunez', club: 'Liverpool', nationality: 'Uruguayan', continent: 'South America', position: 'FWD', age: 25, shirt: 9, goals: 11 },
  { id: 69, name: 'Luis Diaz', club: 'Liverpool', nationality: 'Colombian', continent: 'South America', position: 'FWD', age: 28, shirt: 7, goals: 13 },
  { id: 70, name: 'Trent Alexander-Arnold', club: 'Liverpool', nationality: 'English', continent: 'Europe', position: 'DEF', age: 26, shirt: 66, goals: 3 },
  { id: 71, name: 'Virgil van Dijk', club: 'Liverpool', nationality: 'Dutch', continent: 'Europe', position: 'DEF', age: 33, shirt: 4, goals: 3 },
  { id: 72, name: 'Alisson Becker', club: 'Liverpool', nationality: 'Brazilian', continent: 'South America', position: 'GK', age: 32, shirt: 1, goals: 0 },

  // Manchester City
  { id: 73, name: 'Erling Haaland', club: 'Manchester City', nationality: 'Norwegian', continent: 'Europe', position: 'FWD', age: 24, shirt: 9, goals: 20 },
  { id: 74, name: 'Kevin De Bruyne', club: 'Manchester City', nationality: 'Belgian', continent: 'Europe', position: 'MID', age: 33, shirt: 17, goals: 4 },
  { id: 75, name: 'Bernardo Silva', club: 'Manchester City', nationality: 'Portuguese', continent: 'Europe', position: 'MID', age: 30, shirt: 20, goals: 6 },
  { id: 76, name: 'Phil Foden', club: 'Manchester City', nationality: 'English', continent: 'Europe', position: 'MID', age: 24, shirt: 47, goals: 14 },
  { id: 77, name: 'Ruben Dias', club: 'Manchester City', nationality: 'Portuguese', continent: 'Europe', position: 'DEF', age: 27, shirt: 3, goals: 2 },
  { id: 78, name: 'Ederson', club: 'Manchester City', nationality: 'Brazilian', continent: 'South America', position: 'GK', age: 31, shirt: 31, goals: 0 },

  // Manchester United
  { id: 79, name: 'Marcus Rashford', club: 'Manchester United', nationality: 'English', continent: 'Europe', position: 'FWD', age: 27, shirt: 10, goals: 7 },
  { id: 80, name: 'Bruno Fernandes', club: 'Manchester United', nationality: 'Portuguese', continent: 'Europe', position: 'MID', age: 30, shirt: 18, goals: 10 },
  { id: 81, name: 'Rasmus Hojlund', club: 'Manchester United', nationality: 'Danish', continent: 'Europe', position: 'FWD', age: 22, shirt: 11, goals: 7 },
  { id: 82, name: 'Kobbie Mainoo', club: 'Manchester United', nationality: 'English', continent: 'Europe', position: 'MID', age: 19, shirt: 37, goals: 3 },
  { id: 83, name: 'Andre Onana', club: 'Manchester United', nationality: 'Cameroonian', continent: 'Africa', position: 'GK', age: 28, shirt: 24, goals: 0 },
  { id: 84, name: 'Noussair Mazraoui', club: 'Manchester United', nationality: 'Moroccan', continent: 'Africa', position: 'DEF', age: 27, shirt: 2, goals: 1 },

  // Newcastle United
  { id: 85, name: 'Alexander Isak', club: 'Newcastle United', nationality: 'Swedish', continent: 'Europe', position: 'FWD', age: 25, shirt: 14, goals: 21 },
  { id: 86, name: 'Joelinton', club: 'Newcastle United', nationality: 'Brazilian', continent: 'South America', position: 'MID', age: 28, shirt: 7, goals: 5 },
  { id: 87, name: 'Kieran Trippier', club: 'Newcastle United', nationality: 'English', continent: 'Europe', position: 'DEF', age: 34, shirt: 2, goals: 3 },
  { id: 88, name: 'Bruno Guimaraes', club: 'Newcastle United', nationality: 'Brazilian', continent: 'South America', position: 'MID', age: 27, shirt: 39, goals: 6 },
  { id: 89, name: 'Nick Pope', club: 'Newcastle United', nationality: 'English', continent: 'Europe', position: 'GK', age: 32, shirt: 22, goals: 0 },
  { id: 90, name: 'Harvey Barnes', club: 'Newcastle United', nationality: 'English', continent: 'Europe', position: 'FWD', age: 26, shirt: 15, goals: 8 },

  // Nottingham Forest
  { id: 91, name: 'Taiwo Awoniyi', club: 'Nottingham Forest', nationality: 'Nigerian', continent: 'Africa', position: 'FWD', age: 27, shirt: 9, goals: 8 },
  { id: 92, name: 'Anthony Elanga', club: 'Nottingham Forest', nationality: 'Swedish', continent: 'Europe', position: 'FWD', age: 22, shirt: 22, goals: 8 },
  { id: 93, name: 'Callum Hudson-Odoi', club: 'Nottingham Forest', nationality: 'English', continent: 'Europe', position: 'MID', age: 23, shirt: 14, goals: 5 },
  { id: 94, name: 'Murillo', club: 'Nottingham Forest', nationality: 'Brazilian', continent: 'South America', position: 'DEF', age: 22, shirt: 40, goals: 2 },
  { id: 95, name: 'Matt Turner', club: 'Nottingham Forest', nationality: 'American', continent: 'North America', position: 'GK', age: 30, shirt: 30, goals: 0 },
  { id: 96, name: 'Morgan Gibbs-White', club: 'Nottingham Forest', nationality: 'English', continent: 'Europe', position: 'MID', age: 24, shirt: 10, goals: 7 },

  // Southampton
  { id: 97, name: 'Cameron Archer', club: 'Southampton', nationality: 'English', continent: 'Europe', position: 'FWD', age: 23, shirt: 9, goals: 4 },
  { id: 98, name: 'Kamaldeen Sulemana', club: 'Southampton', nationality: 'Ghanaian', continent: 'Africa', position: 'FWD', age: 22, shirt: 7, goals: 3 },
  { id: 99, name: 'Yukinari Sugawara', club: 'Southampton', nationality: 'Japanese', continent: 'Asia', position: 'DEF', age: 24, shirt: 22, goals: 2 },
  { id: 100, name: 'Jan Bednarek', club: 'Southampton', nationality: 'Polish', continent: 'Europe', position: 'DEF', age: 28, shirt: 5, goals: 1 },
  { id: 101, name: 'Aaron Ramsdale', club: 'Southampton', nationality: 'English', continent: 'Europe', position: 'GK', age: 26, shirt: 1, goals: 0 },
  { id: 102, name: 'Adam Armstrong', club: 'Southampton', nationality: 'English', continent: 'Europe', position: 'FWD', age: 27, shirt: 18, goals: 5 },

  // Tottenham
  { id: 103, name: 'Son Heung-min', club: 'Tottenham', nationality: 'South Korean', continent: 'Asia', position: 'FWD', age: 32, shirt: 7, goals: 14 },
  { id: 104, name: 'James Maddison', club: 'Tottenham', nationality: 'English', continent: 'Europe', position: 'MID', age: 28, shirt: 10, goals: 8 },
  { id: 105, name: 'Dejan Kulusevski', club: 'Tottenham', nationality: 'Swedish', continent: 'Europe', position: 'MID', age: 24, shirt: 21, goals: 7 },
  { id: 106, name: 'Dominic Solanke', club: 'Tottenham', nationality: 'English', continent: 'Europe', position: 'FWD', age: 27, shirt: 9, goals: 7 },
  { id: 107, name: 'Destiny Udogie', club: 'Tottenham', nationality: 'Italian', continent: 'Europe', position: 'DEF', age: 22, shirt: 3, goals: 2 },
  { id: 108, name: 'Fraser Forster', club: 'Tottenham', nationality: 'Scottish', continent: 'Europe', position: 'GK', age: 36, shirt: 20, goals: 0 },

  // West Ham
  { id: 109, name: 'Jarrod Bowen', club: 'West Ham', nationality: 'English', continent: 'Europe', position: 'FWD', age: 28, shirt: 20, goals: 12 },
  { id: 110, name: 'Lucas Paqueta', club: 'West Ham', nationality: 'Brazilian', continent: 'South America', position: 'MID', age: 27, shirt: 11, goals: 5 },
  { id: 111, name: 'Mohammed Kudus', club: 'West Ham', nationality: 'Ghanaian', continent: 'Africa', position: 'MID', age: 24, shirt: 14, goals: 9 },
  { id: 112, name: 'James Ward-Prowse', club: 'West Ham', nationality: 'English', continent: 'Europe', position: 'MID', age: 30, shirt: 7, goals: 4 },
  { id: 113, name: 'Alphonse Areola', club: 'West Ham', nationality: 'French', continent: 'Europe', position: 'GK', age: 31, shirt: 23, goals: 0 },
  { id: 114, name: 'Aaron Cresswell', club: 'West Ham', nationality: 'English', continent: 'Europe', position: 'DEF', age: 34, shirt: 3, goals: 1 },

  // Wolves
  { id: 115, name: 'Matheus Cunha', club: 'Wolves', nationality: 'Brazilian', continent: 'South America', position: 'FWD', age: 25, shirt: 12, goals: 12 },
  { id: 116, name: 'Hwang Hee-chan', club: 'Wolves', nationality: 'South Korean', continent: 'Asia', position: 'FWD', age: 28, shirt: 11, goals: 8 },
  { id: 117, name: 'Nelson Semedo', club: 'Wolves', nationality: 'Portuguese', continent: 'Europe', position: 'DEF', age: 30, shirt: 22, goals: 1 },
  { id: 118, name: 'Jose Sa', club: 'Wolves', nationality: 'Portuguese', continent: 'Europe', position: 'GK', age: 31, shirt: 1, goals: 0 },
  { id: 119, name: 'Andre', club: 'Wolves', nationality: 'Portuguese', continent: 'Europe', position: 'MID', age: 23, shirt: 8, goals: 3 },
  { id: 120, name: 'Mario Lemina', club: 'Wolves', nationality: 'Gabonese', continent: 'Africa', position: 'MID', age: 31, shirt: 5, goals: 3 },
]
