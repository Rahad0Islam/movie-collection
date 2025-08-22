'use strict';
var crypto = require('crypto');

module.exports = function() {
    return {
        movieList: [],

        save(movie) {
            movie.id = crypto.randomBytes(20).toString('hex');
            this.movieList.push(movie);
            return 1;
        },

        find(id) {
            if (id) {
                return this.movieList.find(element => element.id === id);
            } else {
                return this.movieList;
            }
        },

        remove(id) {
            let found = 0;
            this.movieList = this.movieList.filter(element => {
                if (element.id === id) {
                    found = 1;
                    return false;
                } else {
                    return true;
                }
            });
            return found;
        },

        update(id, movie) {
            let index = this.movieList.findIndex(e => e.id === id);
            if (index !== -1) {
                this.movieList[index].title = movie.title;
                this.movieList[index].year = movie.year;
                return 1;
            } else {
                return 0;
            }
        }
    };
};
