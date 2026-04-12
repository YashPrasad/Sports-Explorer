import SportsAPI from './api.js';

class TeamStore {
    constructor() {
        this.teams = [];
        this.filteredTeams = [];
        this.favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
    }

    async loadTeams() {
        const leagues = [
            'NFL',
            'NBA',
            'English Premier League',
            'Indian Premier League',
            'Spanish La Liga'
        ];

        const teams = await SportsAPI.getTeamsForLeagues(leagues);

        const map = new Map();
        for (const t of teams) {
            if (!t || !t.idTeam) continue;
            if (!map.has(t.idTeam)) map.set(t.idTeam, t);
        }

        this.teams = Array.from(map.values());
        this.filteredTeams = [...this.teams];
        return this.teams;
    }

    filterBySearch(query) {
        if (!query) return (team) => true;
        const q = query.toLowerCase();
        return (team) => 
            team.strTeam.toLowerCase().includes(q) || 
            team.strCountry.toLowerCase().includes(q);
    }

    filterByCountry(country) {
        return (team) => !country || team.strCountry === country;
    }

    filterFavouritesOnly() {
        return (team) => this.favourites.includes(team.idTeam);
    }

    sortByName() {
        return (a, b) => a.strTeam.localeCompare(b.strTeam);
    }

    sortByYear() {
        return (a, b) => {
            const yearA = parseInt(a.intFormedYear) || 0;
            const yearB = parseInt(b.intFormedYear) || 0;
            return yearA - yearB;
        };
    }

    updateFilters({ search = '', country = '', sort = 'name', favouritesOnly = false } = {}) {
        let result = [...this.teams];

        result = result.filter(this.filterBySearch(search));
        result = result.filter(this.filterByCountry(country));
        if (favouritesOnly) result = result.filter(this.filterFavouritesOnly());

        result.sort(sort === 'year' ? this.sortByYear() : this.sortByName());

        this.filteredTeams = result;
        return result;
    }

    toggleFavourite(teamId) {
        const index = this.favourites.indexOf(teamId);
        if (index > -1) {
            this.favourites.splice(index, 1);
        } else {
            this.favourites.push(teamId);
        }
        localStorage.setItem('favourites', JSON.stringify(this.favourites));
    }

    isFavourite(teamId) {
        return this.favourites.includes(teamId);
    }

    getCountries() {
        return [...new Set(this.teams.map(team => team.strCountry))].sort();
    }
}

export default new TeamStore();