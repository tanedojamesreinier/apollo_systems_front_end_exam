<template>
  <v-app-bar app color="primary" dark>
    <v-toolbar-title>SpaceX</v-toolbar-title>

    <v-spacer></v-spacer>

    <v-btn text to="/"><v-icon left>mdi-view-list</v-icon>Launches</v-btn>
    <v-btn text to="/rockets"><v-icon left>mdi-rocket-launch</v-icon>Rockets</v-btn>
    <v-btn text to="/favorites"><v-icon left>mdi-star</v-icon>Favorite</v-btn>
  </v-app-bar>
</template>