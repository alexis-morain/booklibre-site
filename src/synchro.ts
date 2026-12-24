// Le texte des pages de la synchronisation (/sync/ et /fr/synchronisation/).
// Une phrase que le serveur `booklibre-sync` ne tient pas est une fausse
// promesse : les durées et les plafonds viennent de son `src/config.ts`.
// La date de `version` est la CONDITIONS_VERSION du serveur, que l'app fait
// accepter à la connexion : changer les conditions, c'est changer les deux.

interface Bloc {
  titre?: string;
  corps?: string[];
  liste?: string[];
}

interface Page {
  path: string;
  title: string;
  description: string;
  chapeau: string[];
  parties: { id: string; titre: string; blocs: Bloc[] }[];
  version: string;
}

export const synchro: { fr: Page; en: Page } = {
  fr: {
    path: "/fr/synchronisation/",
    title: "La synchronisation : vos données et les conditions",
    description:
      "Ce que la synchronisation de Booklibre enverra sur nos serveurs, combien de temps, qui peut le lire, et les conditions du service. Pas encore ouverte.",
    chapeau: [
      "La synchronisation n’est pas encore ouverte. Cette page dit à l’avance ce qu’elle fera de vos photos.",
      "Elle gardera une copie de vos albums sur nos serveurs, pour les retrouver sur votre Mac, votre PC et votre iPhone. Elle est facultative : Booklibre marche en entier sans compte, et rien ne part tant que vous ne l’activez pas.",
    ],
    parties: [
      {
        id: "confidentialite",
        titre: "Confidentialité",
        blocs: [
          {
            titre: "Qui traite vos données",
            corps: [
              "Alexis Morain, entrepreneur individuel, 2 allée Chantoiseau, 37230 Fondettes, France, est responsable du traitement. Écrivez à hello@booklibre.app pour toute question sur vos données.",
            ],
          },
          {
            titre: "Ce qui part sur nos serveurs",
            liste: [
              "Vos photos d’origine, telles quelles. Elles gardent leurs métadonnées EXIF : date, appareil et, si votre téléphone l’a enregistrée, la position GPS de la prise de vue.",
              "Vos albums : mise en page, titres, légendes, dates, lieux, noms des fichiers photo, et l’appareil qui a envoyé chaque version.",
              "Votre adresse e-mail, votre langue, les dates de création du compte et de dernière synchronisation, la version des conditions que vous avez acceptée et la date de cet accord.",
              "Les dates des rappels envoyés avant un effacement, l’empreinte des liens « Garder ma copie » qu’ils contiennent et, si le compte est suspendu, la date et le motif.",
              "L’empreinte et la taille de chaque photo, pour ne pas l’envoyer deux fois et vérifier qu’elle est arrivée entière.",
              "Le nom et le système de chaque appareil connecté, et les dates de ses connexions. Après une déconnexion, le compte en garde la date, et les versions d’album envoyées par cet appareil gardent son nom et son système.",
              "Pour limiter les abus, des compteurs de demandes par compte, par adresse IP et par adresse e-mail. Aucune de ces adresses n’y figure en clair : nous gardons une empreinte, qui change chaque jour.",
            ],
          },
          {
            titre: "À quoi elles servent",
            corps: [
              "À synchroniser vos albums, à vous connecter par un code reçu par e-mail et à vous écrire au sujet du compte : nouvel appareil, rappels avant effacement, suspension. C’est l’exécution du service que vous demandez (RGPD, art. 6.1.b). Les compteurs et la trace d’un compte supprimé reposent sur notre intérêt légitime à prévenir les abus et à prouver un effacement (art. 6.1.f). Aucune publicité, aucune revente.",
            ],
          },
          {
            titre: "Qui peut lire vos photos",
            corps: [
              "Il n’y a pas de chiffrement de bout en bout. Les échanges sont chiffrés, le stockage aussi, mais nos serveurs peuvent lire vos photos et vos albums : techniquement, nous le pourrions donc.",
              "Nous n’ouvrons aucune photo sans un signalement qui vise le compte. Aucun outil n’analyse vos photos. Celui que Cloudflare propose contre les images pédocriminelles ne couvre pas un stockage privé comme celui-ci.",
            ],
          },
          {
            titre: "Où elles sont",
            corps: [
              "Cloudflare héberge le service en tant que sous-traitant (Workers, R2, D1 et l’envoi des e-mails). Les photos, les albums et la base des comptes sont stockés dans l’Union européenne.",
              "Cloudflare est une société américaine. Une requête peut être traitée dans un de ses centres hors de l’Union, selon l’endroit d’où vous vous connectez, et les e-mails peuvent y passer aussi. Son contrat de sous-traitance encadre ces transferts par le Data Privacy Framework et les clauses contractuelles types de la Commission européenne. Cloudflare peut garder des journaux d’accès, selon sa propre politique.",
            ],
          },
          {
            titre: "Combien de temps",
            liste: [
              "La copie de vos albums : tant que vous synchronisez. Après 6 mois (180 jours) sans synchronisation, elle est effacée. Un e-mail vous prévient 30 jours avant, un autre 7 jours avant. Si l’un des deux n’a pas pu partir, l’effacement attend. Le lien « Garder ma copie » de ces e-mails la prolonge de 6 mois, sans synchroniser.",
              "Le compte vidé : supprimé après 30 jours sans connexion d’un appareil.",
              "Une ancienne version d’un album, ou un album que vous supprimez : 30 jours. Un album garde 100 versions au plus ; au-delà, les plus anciennes partent plus tôt. Une photo que plus aucune version ne cite reste encore 30 jours, soit environ 60 jours en tout.",
              "La connexion d’un appareil : 90 jours sans l’utiliser, un an au plus.",
              "Un code de connexion : valable 10 minutes. L’adresse saisie est effacée avec lui, au plus tard le lendemain, si aucun compte n’a été créé ; les sauvegardes automatiques de la base la gardent 30 jours de plus.",
              "Les compteurs contre les abus : de 2 à 3 jours.",
            ],
          },
          {
            titre: "Supprimer votre compte",
            corps: [
              "La suppression se demande depuis l’app et se confirme par un code reçu par e-mail. Vos photos et vos albums sont effacés du stockage. Votre compte est effacé aussitôt de la base ; les sauvegardes automatiques s’effacent d’elles-mêmes au plus 31 jours après la demande. Si l’effacement est interrompu, il reprend tout seul.",
              "Nous gardons 12 mois une empreinte de l’identifiant du compte et la date, sans votre adresse e-mail, pour prouver l’effacement. Vos appareils gardent leurs albums.",
            ],
          },
          {
            titre: "Vos droits",
            corps: [
              "Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur portabilité ou la limitation de leur traitement, et vous opposer à ce qui repose sur notre intérêt légitime. Écrivez à hello@booklibre.app depuis l’adresse du compte : nous répondons sous un mois. Vous pouvez aussi saisir la CNIL (cnil.fr).",
            ],
          },
        ],
      },
      {
        id: "conditions",
        titre: "Conditions",
        blocs: [
          {
            titre: "Le service",
            corps: [
              "La synchronisation est fournie gratuitement par Alexis Morain (coordonnées ci-dessus). Chaque compte dispose de 5 Go, de 200 albums et de 100 Mo par photo. Les anciennes versions et les photos en attente d’effacement comptent dans les 5 Go. Quand la place manque, les nouveaux envois sont refusés et ce qui est déjà en ligne reste. Le service a aussi une capacité totale : si elle est atteinte, il peut refuser de nouveaux envois.",
            ],
          },
          {
            titre: "Gardez vos originaux",
            corps: [
              "La synchronisation ne remplace pas une sauvegarde. La copie s’efface après 6 mois sans synchronisation, et un album supprimé n’y reste que 30 jours. Gardez vos photos ailleurs aussi.",
            ],
          },
          {
            titre: "Votre compte",
            corps: [
              "Le compte s’ouvre avec votre adresse e-mail. Ne donnez à personne les codes que vous recevez : ils donnent accès à vos albums. Un e-mail vous prévient en général quand un nouvel appareil se connecte, mais il peut manquer si trop d’e-mails sont partis ce jour-là.",
            ],
          },
          {
            titre: "Vos photos restent à vous",
            corps: [
              "Vous ne nous cédez aucun droit sur vos photos ni sur vos textes. Vous nous autorisez seulement à les stocker et à les renvoyer à vos appareils.",
              "N’y mettez que ce que vous avez le droit de garder. Sont interdits les contenus illégaux, tout contenu qui montre un mineur dans un contexte sexuel, et les contenus qui portent atteinte aux droits ou à la vie privée d’autrui.",
            ],
          },
          {
            titre: "Suspension",
            corps: [
              "Après un signalement, nous pouvons suspendre un compte dont le contenu enfreint ces conditions ou la loi. La décision est prise par une personne. Vous recevez le motif par e-mail et vous pouvez la contester en écrivant à security@booklibre.app.",
              "Un compte suspendu ne synchronise plus, et ses données ne sont pas effacées tant que la suspension dure. L’app ne permet pas non plus de le supprimer : pour demander l’effacement, écrivez à la même adresse. Les albums restent sur vos appareils.",
            ],
          },
          {
            titre: "Fin et changements",
            corps: [
              "Vous arrêtez quand vous voulez, en supprimant le compte. Si ces conditions changent, l’app vous présente la nouvelle version à la connexion suivante. Elles sont soumises au droit français et ne réduisent pas vos droits de consommateur.",
            ],
          },
        ],
      },
      {
        id: "signalement",
        titre: "Nous contacter, signaler un contenu",
        blocs: [
          {
            corps: [
              "security@booklibre.app est le point de contact pour les signalements, pour les utilisateurs comme pour les autorités, en français ou en anglais.",
              "Un album synchronisé n’a pas de page publique. Pour signaler un contenu, dites-nous ce que c’est, pourquoi il est illicite et ce qui permet de retrouver le compte, par exemple son adresse e-mail. N’envoyez jamais d’image pédocriminelle : décrivez-la, et signalez-la aussi sur internet-signalement.gouv.fr.",
              "Nous examinons chaque signalement et vous disons ce que nous avons décidé.",
            ],
          },
        ],
      },
      {
        id: "apercu",
        titre: "Synchronisation ou aperçu partageable",
        blocs: [
          {
            corps: ["Ce sont deux services séparés. Activer l’un n’active pas l’autre."],
            liste: [
              "La synchronisation est privée : vos albums n’y ont ni lien ni page publique, et ne vont qu’à vos appareils connectés. Elle garde vos photos d’origine, métadonnées comprises, et demande un compte.",
              "L’aperçu se montre : toute personne qui a le lien voit les planches de l’album. Il ne contient que des images des pages, sans métadonnées. Il ne demande pas de compte et s’efface 30 jours après sa dernière mise à jour.",
            ],
          },
        ],
      },
    ],
    version: "Version du 23 décembre 2026.",
  },
  en: {
    path: "/sync/",
    title: "Sync: your data and the terms",
    description:
      "What Booklibre sync will send to our servers, for how long, who can read it, and the terms of the service. Not open yet.",
    chapeau: [
      "Sync is not open yet. This page says in advance what it will do with your photos.",
      "It will keep a copy of your albums on our servers, so you find them on your Mac, your PC and your iPhone. It is optional: all of Booklibre works without an account, and nothing leaves until you turn it on.",
    ],
    parties: [
      {
        id: "privacy",
        titre: "Privacy",
        blocs: [
          {
            titre: "Who handles your data",
            corps: [
              "Alexis Morain, sole trader, 2 allée Chantoiseau, 37230 Fondettes, France, is the data controller. Write to hello@booklibre.app with any question about your data.",
            ],
          },
          {
            titre: "What goes to our servers",
            liste: [
              "Your original photos, as they are. They keep their EXIF metadata: date, camera and, if your phone recorded it, the GPS position where the photo was taken.",
              "Your albums: layout, titles, captions, dates, places, photo file names, and the device that sent each version.",
              "Your e-mail address, your language, the dates the account was created and last synced, the version of the terms you accepted and when.",
              "The dates of the reminders sent before an erasure, a hash of the “Keep my copy” links they contain and, if the account is suspended, the date and the reason.",
              "The hash and size of each photo, so it is not sent twice and to check it arrived whole.",
              "The name and system of each connected device, and the dates it connected. After a sign-out, the account keeps its date, and the album versions sent by that device keep its name and system.",
              "To limit abuse, counts of requests per account, per IP address and per e-mail address. Neither address is stored in clear: we keep a hash, which changes every day.",
            ],
          },
          {
            titre: "What it is for",
            corps: [
              "Syncing your albums, signing you in with a code sent by e-mail, and writing to you about the account: new device, reminders before erasure, suspension. This is performing the service you ask for (GDPR, art. 6.1.b). The counts and the trace of a deleted account rest on our legitimate interest in preventing abuse and proving an erasure (art. 6.1.f). No advertising, no resale.",
            ],
          },
          {
            titre: "Who can read your photos",
            corps: [
              "There is no end-to-end encryption. Transfers are encrypted and so is storage, but our servers can read your photos and albums, so technically we could too.",
              "We open no photo without a report about the account. No tool scans your photos. The one Cloudflare offers against child sexual abuse images does not cover private storage like this.",
            ],
          },
          {
            titre: "Where it is",
            corps: [
              "Cloudflare hosts the service as a processor (Workers, R2, D1 and e-mail sending). Photos, albums and the account database are stored in the European Union.",
              "Cloudflare is a US company. A request may be handled in one of its data centres outside the Union, depending on where you connect from, and e-mails may pass through them too. Its data processing agreement covers these transfers with the Data Privacy Framework and the European Commission’s standard contractual clauses. Cloudflare may keep access logs, under its own policy.",
            ],
          },
          {
            titre: "For how long",
            liste: [
              "The copy of your albums: as long as you sync. After 6 months (180 days) without a sync, it is erased. One e-mail warns you 30 days before, another 7 days before. If either could not be sent, the erasure waits. The “Keep my copy” link in those e-mails extends it by 6 months, without a sync.",
              "The emptied account: deleted after 30 days without a device connecting.",
              "An older version of an album, or an album you delete: 30 days. An album keeps 100 versions at most; beyond that, the oldest go sooner. A photo that no version uses any more stays another 30 days, so about 60 days in all.",
              "A device’s sign-in: 90 days without use, one year at most.",
              "A sign-in code: valid 10 minutes. The address you typed is erased with it, by the next day at the latest, if no account was created; the automatic backups of the database keep it 30 more days.",
              "The counts against abuse: 2 to 3 days.",
            ],
          },
          {
            titre: "Deleting your account",
            corps: [
              "You ask for deletion in the app and confirm it with a code sent by e-mail. Your photos and albums are erased from storage. Your account is erased from the database at once; the automatic backups erase themselves at most 31 days after the request. If the erasure is interrupted, it resumes by itself.",
              "For 12 months we keep a hash of the account identifier and the date, without your e-mail address, to prove the erasure. Your devices keep their albums.",
            ],
          },
          {
            titre: "Your rights",
            corps: [
              "You can ask for access to your data, its correction, its erasure, its portability or a limit on its processing, and object to what rests on our legitimate interest. Write to hello@booklibre.app from the account’s address: we answer within a month. You can also complain to your data protection authority, in France the CNIL (cnil.fr).",
            ],
          },
        ],
      },
      {
        id: "terms",
        titre: "Terms",
        blocs: [
          {
            titre: "The service",
            corps: [
              "Sync is provided free of charge by Alexis Morain (contact details above). Each account gets 5 GB, 200 albums and 100 MB per photo. Older versions and photos waiting to be erased count towards the 5 GB. When space runs out, new uploads are refused and what is already online stays. The service also has a total capacity: once it is reached, new uploads may be refused.",
            ],
          },
          {
            titre: "Keep your originals",
            corps: [
              "Sync does not replace a backup. The copy is erased after 6 months without a sync, and a deleted album stays there only 30 days. Keep your photos somewhere else too.",
            ],
          },
          {
            titre: "Your account",
            corps: [
              "The account opens with your e-mail address. Give nobody the codes you receive: they open your albums. An e-mail usually tells you when a new device connects, but it may be missing if too many e-mails went out that day.",
            ],
          },
          {
            titre: "Your photos stay yours",
            corps: [
              "You give us no rights over your photos or your texts. You only allow us to store them and send them back to your devices.",
              "Only put there what you have the right to keep. Forbidden: illegal content, any content showing a minor in a sexual context, and content that harms other people’s rights or privacy.",
            ],
          },
          {
            titre: "Suspension",
            corps: [
              "After a report, we may suspend an account whose content breaks these terms or the law. A person makes the decision. You receive the reason by e-mail and can contest it by writing to security@booklibre.app.",
              "A suspended account no longer syncs, and its data is not erased while the suspension lasts. The app cannot delete it either: to ask for erasure, write to the same address. The albums stay on your devices.",
            ],
          },
          {
            titre: "Ending and changes",
            corps: [
              "You stop whenever you like, by deleting the account. If these terms change, the app shows you the new version the next time you sign in. They are governed by French law and do not reduce your rights as a consumer.",
            ],
          },
        ],
      },
      {
        id: "report",
        titre: "Contact us, report content",
        blocs: [
          {
            corps: [
              "security@booklibre.app is the contact point for reports, for users and for authorities, in French or in English.",
              "A synced album has no public page. To report content, tell us what it is, why it is illegal and what helps us find the account, such as its e-mail address. Never send a child sexual abuse image: describe it, and report it to your national hotline as well (in France, internet-signalement.gouv.fr).",
              "We examine every report and tell you what we decided.",
            ],
          },
        ],
      },
      {
        id: "preview",
        titre: "Sync or shareable preview",
        blocs: [
          {
            corps: ["These are two separate services. Turning one on does not turn on the other."],
            liste: [
              "Sync is private: your albums have no link and no public page, and only go to your connected devices. It keeps your original photos, metadata included, and needs an account.",
              "The preview is made to be shown: anyone with the link sees the album’s spreads. It holds only images of the pages, without metadata. It needs no account and is deleted 30 days after its last update.",
            ],
          },
        ],
      },
    ],
    version: "Version of 23 December 2026.",
  },
};
