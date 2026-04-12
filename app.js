import store from './store.js';
import UI from './ui.js';

class App {
    constructor() {
        this.ui = new UI();
        this.debouncedSearch = this.debounce(this.handleSearch, 300);
        this.init();
    }

    async init() {
        await store.loadTeams();
        this.setupFilters();
        this.render();
        this.bindEvents();
    }

    setupFilters() {
        const countries = store.getCountries();
        const countrySelect = document.getElementById('countryFilter');
        
        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country;
            option.textContent = country;
            countrySelect.appendChild(option);
        });
    }

    bindEvents() {
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.debouncedSearch(e.target.value);
        });

        document.getElementById('countryFilter').addEventListener('change', () => this.render());
        document.getElementById('sortSelect').addEventListener('change', () => this.render());

        document.getElementById('clearFilters').addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            document.getElementById('countryFilter').value = '';
            document.getElementById('sortSelect').value = 'name';
            this.render();
        });

        document.getElementById('themeToggle').addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            document.body.classList.toggle('dark-theme');
        });

        document.getElementById('showFavourites').addEventListener('click', () => {
            this.showFavouritesPanel();
        });
    }

    handleSearch(query) {
        store.updateFilters({ search: query });
        this.render();
    }

    render() {
        const teams = store.filteredTeams;
        this.ui.renderTeams(teams);
        this.updateStats(teams);
    }

    updateStats(teams) {
        document.getElementById('totalTeams').textContent = `${teams.length} teams`;
        document.getElementById('resultsCount').textContent = 
            `${teams.length} teams found`;
        document.getElementById('favouritesCount').textContent = 
            `⭐ ${store.favourites.length}`;
    }

    showFavouritesPanel() {
        store.updateFilters({ favouritesOnly: true });
        this.ui.renderFavouritesPanel(store.filteredTeams);
        this.ui.showFavouritesPanel();
    }

    debounce(func, wait) {
        let timeout;
        const self = this;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(self, args), wait);
        };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.appInstance = new App();
});