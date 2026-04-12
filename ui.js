import store from './store.js';
import SportsAPI from './api.js';

class UI {
    constructor() {
        this.teamsGrid = document.getElementById('teamsGrid');
        this.favouritesPanel = document.getElementById('favouritesPanel');
        this.favouritesList = document.getElementById('favouritesList');
        this.toast = document.getElementById('toast');
        this.searchSpinner = document.getElementById('searchSpinner');
    }

    renderTeams(teams) {
        if (!teams.length) {
            this.teamsGrid.innerHTML = this.emptyState();
            return;
        }

        this.teamsGrid.innerHTML = teams.map(team => this.teamCardHTML(team)).join('');
        this.bindFavouriteButtons();
    }

    teamCardHTML(team) {
    const isFav = store.isFavourite(team.idTeam);
    const flag = SportsAPI.getTeamFlag(team.strCountry);
    const year = team.intFormedYear || 'N/A';
    const leagueLabel = team.leagueName ? `<div class="team-meta-item"><strong>League:</strong> ${team.leagueName}</div>` : '';
    const placeholder = 'https://via.placeholder.com/100?text=Logo';
    const rawBadge = team.strTeamBadge || team.strTeamLogo || '';
    const badgeUrl = rawBadge && typeof rawBadge === 'string' ? rawBadge.replace(/^http:/, 'https:') : placeholder;
        
        return `
            <article class="team-card" data-team-id="${team.idTeam}">
                <button class="team-favourite ${isFav ? 'active' : ''}" 
                        data-team-id="${team.idTeam}" 
                        title="${isFav ? 'Remove from favourites' : 'Add to favourites'}">
                    ⭐
                </button>
                
             <img src="${badgeUrl}" 
                     alt="${team.strTeam}" 
                     class="team-logo"
                 onerror="this.src='https://via.placeholder.com/100?text=Logo'">
                
                <h3 class="team-name">${team.strTeam}</h3>
                
                <div class="team-meta">
                    <div class="team-meta-item">
                        <span class="flag">${flag}</span>
                        <span>${team.strCountry}</span>
                    </div>
                    <div class="team-meta-item">
                        <span>📅</span>
                        <span>Founded ${year}</span>
                    </div>
                    ${team.strStadium ? `
                    <div class="team-meta-item">
                        <span>🏟️</span>
                        <span>${team.strStadium}</span>
                    </div>` : ''}
                    ${leagueLabel}
                </div>
            </article>
        `;
    }

    emptyState() {
        return `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>No teams found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
    }

    renderFavouritesPanel(teams) {
        if (!teams.length) {
            this.favouritesList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">⭐</div>
                    <h3>No favourites yet</h3>
                    <p>Add some teams to your favourites!</p>
                </div>
            `;
            return;
        }

        this.favouritesList.innerHTML = teams.map(team => this.favouriteItemHTML(team)).join('');
        this.bindFavouriteButtons(this.favouritesList);
    }

    favouriteItemHTML(team) {
        const placeholder = 'https://via.placeholder.com/64?text=Logo';
        const rawBadge = team.strTeamBadge || team.strTeamLogo || '';
        const badgeUrl = rawBadge && typeof rawBadge === 'string' ? rawBadge.replace(/^http:/, 'https:') : placeholder;

        return `
            <div class="favourite-item" data-team-id="${team.idTeam}">
                <img src="${badgeUrl}" alt="${team.strTeam}" class="favourite-logo" onerror="this.src='${placeholder}'">
                <div>
                    <h4>${team.strTeam}</h4>
                    <span>${team.strCountry} • ${team.intFormedYear || 'N/A'}</span>
                </div>
                <button class="favourite-remove" data-team-id="${team.idTeam}">✕</button>
            </div>
        `;
    }

    bindFavouriteButtons(container = document) {
        container.querySelectorAll('.team-favourite, .favourite-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const teamId = e.currentTarget.dataset.teamId;
                store.toggleFavourite(teamId);

                const app = window.appInstance;
                app.render();

                this.showToast(
                    store.isFavourite(teamId) 
                        ? 'Added to favourites! ⭐' 
                        : 'Removed from favourites'
                );
            });
        });
    }

    showFavouritesPanel() {
        this.favouritesPanel.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    hideFavouritesPanel() {
        this.favouritesPanel.classList.remove('show');
        document.body.style.overflow = '';
    }

    showSpinner() {
        this.searchSpinner.classList.remove('hidden');
    }

    hideSpinner() {
        this.searchSpinner.classList.add('hidden');
    }

    showToast(message, duration = 3000) {
        this.toast.textContent = message;
        this.toast.classList.remove('hidden', 'show');
        this.toast.offsetHeight;
        
        this.toast.classList.add('show');
        setTimeout(() => {
            this.toast.classList.remove('show');
            setTimeout(() => this.toast.classList.add('hidden'), 400);
        }, duration);
    }
}

export default UI;