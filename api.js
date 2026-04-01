const API_BASE = 'https://www.thesportsdb.com/api/v1/json/3';

class SportsAPI {
    static async getTeams(leagueId = '4328') { // Premier League
        try {
            const response = await fetch(`${API_BASE}/lookup_all_teams.php?id=${leagueId}`);
            const data = await response.json();
            return data.teams || [];
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    }

    static getTeamFlag(country) {
        // Simple country flag emoji mapping
        const flags = {
            'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
            'Spain': '🇪🇸',
            'Italy': '🇮🇹',
            'Germany': '🇩🇪',
            'France': '🇫🇷'
        };
        return flags[country] || '🌍';
    }
}

export default SportsAPI;