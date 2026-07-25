# RepeaterBot
A simple Discord bot that allows you to save sets of sent messages under a name, and then have the bot replay then whenever necessary.

## Commands
- `/listen <name>` - Sets the bot to Listening Mode. It will track all messages sent by you in the server until you enter `/save`. Include a name for the resulting message set.
- `/save` - End Listening Mode and save all messages you sent from when you executed `/listen` until now.
- `/repeat <name>` - Makes the bot repeat all messages in the desired message set (currently 1 second between messages).