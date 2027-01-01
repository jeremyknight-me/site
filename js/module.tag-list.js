let jkTagList = {
    init: function() {
        document.getElementById('tag-search').addEventListener('input', this.handleInput);
    },
    handleInput: function(e) {
        const search = document.getElementById('tag-search').value.toLowerCase();
        const nodes = document.querySelectorAll('div#tag-list a span');
        nodes.forEach(node => {
            node.classList.toggle('tag-match', search.length > 0 && node.innerText.toLowerCase().includes(search));
        });
    }
};

export { jkTagList as default };
