new Vue({
    el: '#vue',
    data: {
        items: [
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Spaghetti_aglio%2C_olio_e_peperoncino_%2816284859030%29.jpg',
                title: 'Pasta',
                description: 'Healthy Pasta',
                category: 'Italian',
                price: 14.99,
                rating: 4.8,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Jacques_Lameloise%2C_escab%C3%A8che_d%27%C3%A9crevisses_sur_gaspacho_d%27asperge_et_cresson.jpg',
                title: 'Red Crab',
                description: 'Fresh from Alaska',
                category: 'Seafood',
                price: 28.50,
                rating: 4.9,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Breakfast_at_Irving_Street_Kitchen.jpg',
                title: 'Breakfast Special',
                description: 'Good for the soul',
                category: 'Breakfast',
                price: 12.00,
                rating: 4.7,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Seafood_linguine.jpg',
                title: 'Sea Shells Mix',
                description: 'For the shell lovers',
                category: 'Seafood',
                price: 22.99,
                rating: 4.6,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Various_kebab.jpg',
                title: 'Ultimate Kebab',
                description: 'The best from Middle East',
                category: 'Middle Eastern',
                price: 18.99,
                rating: 4.8,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Chicken_steak_with_pepper_sauce.jpg',
                title: 'Chicken Steak',
                description: 'Grilled to perfection',
                category: 'Grill',
                price: 19.50,
                rating: 4.7,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/.Filet_mignon_et_foie_gras_au_muscat_de_Beaumes-de-Venise%2C_Pastis_Bistro%2C_Palo_Alto.jpg',
                title: 'Filet Mignon',
                description: 'Juicy steak served with potatoes au gratin',
                category: 'Steakhouse',
                price: 34.99,
                rating: 4.9,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dishes_at_Bistro_C%2C_Hastings_Street%2C_Noosa_Heads%2C_Queensland_02.jpg',
                title: 'Bistro Brunch',
                description: 'A touch of Australia',
                category: 'Brunch',
                price: 15.50,
                rating: 4.5,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/3/32/2011-04-09_17.02.43%2C_Whispers_Cafe_and_Creperie%2C_Belmont%2C_CA_%285982715933%29.jpg',
                title: 'California Crepe',
                description: 'Stuffed with grilled shrimp',
                category: 'Creperie',
                price: 13.99,
                rating: 4.6,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Hamburguesa_de_carne.jpg',
                title: 'Top Burger',
                description: 'The tallest hamburger from Peru',
                category: 'Burgers',
                price: 16.00,
                rating: 4.8,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Round_Table_chicken_%26_garlic_pizza.JPG',
                title: 'Chicken Garlic Pizza',
                description: 'Our specialty pizza',
                category: 'Pizza',
                price: 17.50,
                rating: 4.7,
                added: false
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Stir_Fry_Wok_-_Free_For_Commercial_Use_-_FFCU_%2827159057131%29.jpg',
                title: 'Wok away healthy',
                description: 'Healthy blend of noodles and vegies',
                category: 'Asian',
                price: 13.50,
                rating: 4.5,
                added: false
            }
        ]
    },
    computed: {
        cartCount: function() {
            var count = 0;
            for (var i = 0; i < this.items.length; i++) {
                if (this.items[i].added) {
                    count++;
                }
            }
            return count;
        }
    },
    methods: {
        toggleCart: function(item) {
            item.added = !item.added;
        }
    }
});
