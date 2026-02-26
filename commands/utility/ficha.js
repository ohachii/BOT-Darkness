const { SlashCommandBuilder, SlashCommandStringOption, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('criarficha')
        .setDescription('Criação de Ficha D&D5e')
        .addStringOption((option) => option.setName('nome').setDescription('Nome do Personagem'))
        .addNumberOption((option) => option.setName('vida').setDescription('Vida do Personagem'))
        .addNumberOption((option) => option.setName('defesa').setDescription('Defesa do Personagem')),
    async execute(interaction) {
        const nome = interaction.options.getString('nome')
        const vida = interaction.options.getNumber('vida')
        const defesa = interaction.options.getNumber('defesa')

        const exampleEmbed = new EmbedBuilder()
            .setTitle(nome)
            .addFields([
                { name: 'Vida do Personagem:', value: `${vida}`, inline: true },
                { name: 'Defesa do viado:', value: `${defesa}`, inline: true }]
            )
        interaction.reply({ content: 'algo', embeds: [exampleEmbed] })
        console.log(interaction)
    }
}