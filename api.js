const API_BASE = 'https://www.thesportsdb.com/api/v1/json/3';

class SportsAPI {

    static async getTeamsByLeagueName(leagueName) {
        try {
            const url = `${API_BASE}/search_all_teams.php?l=${encodeURIComponent(leagueName)}`;
            const response = await fetch(url);
            const data = await response.json();
            return data.teams || [];
        } catch (error) {
            console.error('API Error (league:', leagueName, '):', error);
            return [];
        }
    }

    static async getTeamsForLeagues(leagueNames = []) {
        const promises = leagueNames.map(name =>
            this.getTeamsByLeagueName(name).then(teams => (teams || []).map(t => ({ ...t, leagueName: name })))
        );
        const results = await Promise.all(promises);
        return results.flat();
    }

    static getTeamFlag(country) {
        const flags = {
            'England': '🏴',
            'Spain': '🇪🇸',
            'Italy': '🇮🇹',
            'Germany': '🇩🇪',
            'France': '🇫🇷',
            'India': '🇮🇳',
            'United States': '🇺🇸'
        };
        return flags[country] || '🌍';
    }
}

export default SportsAPI;