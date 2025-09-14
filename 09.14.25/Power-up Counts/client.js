var t = TrelloPowerUp.iframe();

TrelloPowerUp.initialize({
  'board-buttons': function(t, opts) {
    return [{
      icon: 'https://images.icon-icons.com/4322/PNG/512/circle_load_reload_arrow_refresh_loading_rotate_icon_267850.png',
      text: 'Board Stats',
      callback: function(t) {
        return t.board('all')
          .then(function(board) {
            let openCards = board.cards.filter(card => card.closed === false).length;
            let checklists = board.cards.reduce((sum, card) => sum + (card.checklists ? card.checklists.length : 0), 0);
            let customFields = board.customFields ? board.customFields.length : 0;

            return t.popup({
              title: 'Board Stats',
              url: 'index.html',
              args: {
                openCards: openCards,
                checklists: checklists,
                customFields: customFields
              }
            });
          });
      }
    }];
  },

  'show-authorization': function(t, options){
    return t.popup({
      title: 'Authorize',
      url: 'index.html'
    });
  }
});

if (window.location.search.includes('openCards')) {
  const params = new URLSearchParams(window.location.search);
  document.getElementById('output').innerHTML = `
    <p><strong>Open Cards:</strong> ${params.get('openCards')}</p>
    <p><strong>Checklists:</strong> ${params.get('checklists')}</p>
    <p><strong>Custom Fields:</strong> ${params.get('customFields')}</p>
  `;
}