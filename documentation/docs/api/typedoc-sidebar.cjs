// @ts-check
/** @type {import("@docusaurus/plugin-content-docs").SidebarsConfig} */
const typedocSidebar = {
  items: [
    {
      type: "category",
      label: "app",
      items: [
        {
          type: "category",
          label: "Variables",
          items: [
            {
              type: "doc",
              id: "api/app/variables/export=",
              label: "export="
            }
          ]
        }
      ],
      link: {
        type: "doc",
        id: "api/app/index"
      }
    },
    {
      type: "category",
      label: "config",
      items: [
        {
          type: "category",
          label: "database",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/config/database/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/config/database/index"
          }
        }
      ]
    },
    {
      type: "category",
      label: "controllers",
      items: [
        {
          type: "category",
          label: "adminController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/adminController/functions/modifierRoleUtilisateur",
                  label: "modifierRoleUtilisateur"
                },
                {
                  type: "doc",
                  id: "api/controllers/adminController/functions/modifierStatutUtilisateur",
                  label: "modifierStatutUtilisateur"
                },
                {
                  type: "doc",
                  id: "api/controllers/adminController/functions/obtenirUtilisateurs",
                  label: "obtenirUtilisateurs"
                },
                {
                  type: "doc",
                  id: "api/controllers/adminController/functions/supprimerUtilisateurDefinitif",
                  label: "supprimerUtilisateurDefinitif"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/adminController/index"
          }
        },
        {
          type: "category",
          label: "authController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/authController/functions/login",
                  label: "login"
                },
                {
                  type: "doc",
                  id: "api/controllers/authController/functions/logout",
                  label: "logout"
                },
                {
                  type: "doc",
                  id: "api/controllers/authController/functions/register",
                  label: "register"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/authController/index"
          }
        },
        {
          type: "category",
          label: "commentController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/addComment",
                  label: "addComment"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/editComment",
                  label: "editComment"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/getComments",
                  label: "getComments"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/handleCommentReaction",
                  label: "handleCommentReaction"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/handleReaction",
                  label: "handleReaction"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/removeCommentApi",
                  label: "removeCommentApi"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/renderPostPage",
                  label: "renderPostPage"
                },
                {
                  type: "doc",
                  id: "api/controllers/commentController/functions/supprimerCommentaireMod",
                  label: "supprimerCommentaireMod"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/commentController/index"
          }
        },
        {
          type: "category",
          label: "conversationController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/addParticipants",
                  label: "addParticipants"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/createDirect",
                  label: "createDirect"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/createGroup",
                  label: "createGroup"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/deleteConversation",
                  label: "deleteConversation"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/getMembers",
                  label: "getMembers"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/getMyConversations",
                  label: "getMyConversations"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/leaveGroup",
                  label: "leaveGroup"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/masquerConversation",
                  label: "masquerConversation"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/removeParticipant",
                  label: "removeParticipant"
                },
                {
                  type: "doc",
                  id: "api/controllers/conversationController/functions/renameGroup",
                  label: "renameGroup"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/conversationController/index"
          }
        },
        {
          type: "category",
          label: "friendshipController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/friendshipController/functions/listerAbonnements",
                  label: "listerAbonnements"
                },
                {
                  type: "doc",
                  id: "api/controllers/friendshipController/functions/listerAbonnes",
                  label: "listerAbonnes"
                },
                {
                  type: "doc",
                  id: "api/controllers/friendshipController/functions/listerAmis",
                  label: "listerAmis"
                },
                {
                  type: "doc",
                  id: "api/controllers/friendshipController/functions/neplusSuivre",
                  label: "neplusSuivre"
                },
                {
                  type: "doc",
                  id: "api/controllers/friendshipController/functions/suivre",
                  label: "suivre"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/friendshipController/index"
          }
        },
        {
          type: "doc",
          id: "api/controllers/hashtagController/index",
          label: "hashtagController"
        },
        {
          type: "category",
          label: "messageController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/deleteMessage",
                  label: "deleteMessage"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/editMessage",
                  label: "editMessage"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/getMessages",
                  label: "getMessages"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/markAsRead",
                  label: "markAsRead"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/reagirMessage",
                  label: "reagirMessage"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/retirerReaction",
                  label: "retirerReaction"
                },
                {
                  type: "doc",
                  id: "api/controllers/messageController/functions/sendMessage",
                  label: "sendMessage"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/messageController/index"
          }
        },
        {
          type: "category",
          label: "notificationController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/notificationController/functions/getMine",
                  label: "getMine"
                },
                {
                  type: "doc",
                  id: "api/controllers/notificationController/functions/getUnreadCount",
                  label: "getUnreadCount"
                },
                {
                  type: "doc",
                  id: "api/controllers/notificationController/functions/markAsRead",
                  label: "markAsRead"
                },
                {
                  type: "doc",
                  id: "api/controllers/notificationController/functions/updateSettings",
                  label: "updateSettings"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/notificationController/index"
          }
        },
        {
          type: "category",
          label: "postController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/createCollage",
                  label: "createCollage"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/createDuo",
                  label: "createDuo"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/createPublication",
                  label: "createPublication"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/createRepost",
                  label: "createRepost"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/deletePost",
                  label: "deletePost"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/getImages",
                  label: "getImages"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/getImagesApi",
                  label: "getImagesApi"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/getPublication",
                  label: "getPublication"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/getRemixChain",
                  label: "getRemixChain"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/getUserImagesApi",
                  label: "getUserImagesApi"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/sharePublication",
                  label: "sharePublication"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/supprimerPublication",
                  label: "supprimerPublication"
                },
                {
                  type: "doc",
                  id: "api/controllers/postController/functions/uploadImage",
                  label: "uploadImage"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/postController/index"
          }
        },
        {
          type: "category",
          label: "profileController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/profileController/functions/getByPseudo",
                  label: "getByPseudo"
                },
                {
                  type: "doc",
                  id: "api/controllers/profileController/functions/getMe",
                  label: "getMe"
                },
                {
                  type: "doc",
                  id: "api/controllers/profileController/functions/updateMe",
                  label: "updateMe"
                },
                {
                  type: "doc",
                  id: "api/controllers/profileController/functions/uploadAvatar",
                  label: "uploadAvatar"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/profileController/index"
          }
        },
        {
          type: "category",
          label: "publicationController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/publicationController/functions/creerPublication",
                  label: "creerPublication"
                },
                {
                  type: "doc",
                  id: "api/controllers/publicationController/functions/modifierCommentaires",
                  label: "modifierCommentaires"
                },
                {
                  type: "doc",
                  id: "api/controllers/publicationController/functions/modifierLegende",
                  label: "modifierLegende"
                },
                {
                  type: "doc",
                  id: "api/controllers/publicationController/functions/modifierVisibilite",
                  label: "modifierVisibilite"
                },
                {
                  type: "doc",
                  id: "api/controllers/publicationController/functions/obtenirPublication",
                  label: "obtenirPublication"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/publicationController/index"
          }
        },
        {
          type: "doc",
          id: "api/controllers/reactionController/index",
          label: "reactionController"
        },
        {
          type: "category",
          label: "reportController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/reportController/functions/creerSignalement",
                  label: "creerSignalement"
                },
                {
                  type: "doc",
                  id: "api/controllers/reportController/functions/modifierStatutSignalement",
                  label: "modifierStatutSignalement"
                },
                {
                  type: "doc",
                  id: "api/controllers/reportController/functions/obtenirMesSignalements",
                  label: "obtenirMesSignalements"
                },
                {
                  type: "doc",
                  id: "api/controllers/reportController/functions/obtenirSignalement",
                  label: "obtenirSignalement"
                },
                {
                  type: "doc",
                  id: "api/controllers/reportController/functions/obtenirSignalements",
                  label: "obtenirSignalements"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/reportController/index"
          }
        },
        {
          type: "category",
          label: "searchController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/searchController/functions/afficherPageRecherche",
                  label: "afficherPageRecherche"
                },
                {
                  type: "doc",
                  id: "api/controllers/searchController/functions/apiRecherche",
                  label: "apiRecherche"
                },
                {
                  type: "doc",
                  id: "api/controllers/searchController/functions/apiSuggestionsHashtags",
                  label: "apiSuggestionsHashtags"
                },
                {
                  type: "doc",
                  id: "api/controllers/searchController/functions/apiTendances",
                  label: "apiTendances"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/searchController/index"
          }
        },
        {
          type: "category",
          label: "userController",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/blockUser",
                  label: "blockUser"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/changeUserRoleAdmin",
                  label: "changeUserRoleAdmin"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/deleteAccount",
                  label: "deleteAccount"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/getBlockedUsers",
                  label: "getBlockedUsers"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/searchUsersAdmin",
                  label: "searchUsersAdmin"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/unblockUser",
                  label: "unblockUser"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/updateEmail",
                  label: "updateEmail"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/updatePassword",
                  label: "updatePassword"
                },
                {
                  type: "doc",
                  id: "api/controllers/userController/functions/updatePseudo",
                  label: "updatePseudo"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/controllers/userController/index"
          }
        }
      ]
    },
    {
      type: "category",
      label: "middlewares",
      items: [
        {
          type: "category",
          label: "adminMiddleware",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/adminMiddleware/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/adminMiddleware/index"
          }
        },
        {
          type: "category",
          label: "adminOrModeratorMiddleware",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/adminOrModeratorMiddleware/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/adminOrModeratorMiddleware/index"
          }
        },
        {
          type: "category",
          label: "authMiddleware",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/authMiddleware/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/authMiddleware/index"
          }
        },
        {
          type: "doc",
          id: "api/middlewares/errorMiddleware/index",
          label: "errorMiddleware"
        },
        {
          type: "category",
          label: "handleUpload",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/handleUpload/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/handleUpload/index"
          }
        },
        {
          type: "category",
          label: "publicationPermissionMiddleware",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/publicationPermissionMiddleware/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/publicationPermissionMiddleware/index"
          }
        },
        {
          type: "category",
          label: "superAdminMiddleware",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/superAdminMiddleware/functions/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/superAdminMiddleware/index"
          }
        },
        {
          type: "category",
          label: "uploadMiddleware",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/middlewares/uploadMiddleware/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/middlewares/uploadMiddleware/index"
          }
        },
        {
          type: "doc",
          id: "api/middlewares/validationMiddleware/index",
          label: "validationMiddleware"
        }
      ]
    },
    {
      type: "category",
      label: "models",
      items: [
        {
          type: "category",
          label: "commentModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/commentModel/functions/createComment",
                  label: "createComment"
                },
                {
                  type: "doc",
                  id: "api/models/commentModel/functions/deleteComment",
                  label: "deleteComment"
                },
                {
                  type: "doc",
                  id: "api/models/commentModel/functions/getCommentById",
                  label: "getCommentById"
                },
                {
                  type: "doc",
                  id: "api/models/commentModel/functions/getCommentsByPostId",
                  label: "getCommentsByPostId"
                },
                {
                  type: "doc",
                  id: "api/models/commentModel/functions/updateComment",
                  label: "updateComment"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/commentModel/index"
          }
        },
        {
          type: "category",
          label: "conversationMemberModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/addMember",
                  label: "addMember"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/addMembers",
                  label: "addMembers"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/afficherPourMembre",
                  label: "afficherPourMembre"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/afficherPourTous",
                  label: "afficherPourTous"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/getIdMessageMasqueJusqua",
                  label: "getIdMessageMasqueJusqua"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/markAsReadForMember",
                  label: "markAsReadForMember"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/masquerPourMembre",
                  label: "masquerPourMembre"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/removeMember",
                  label: "removeMember"
                },
                {
                  type: "doc",
                  id: "api/models/conversationMemberModel/functions/setCreateur",
                  label: "setCreateur"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/conversationMemberModel/index"
          }
        },
        {
          type: "category",
          label: "conversationModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/createConversation",
                  label: "createConversation"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/deleteConversation",
                  label: "deleteConversation"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/findDirectConversationBetween",
                  label: "findDirectConversationBetween"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/getConversationById",
                  label: "getConversationById"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/getConversationsForUser",
                  label: "getConversationsForUser"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/getMembers",
                  label: "getMembers"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/isCreateur",
                  label: "isCreateur"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/isMember",
                  label: "isMember"
                },
                {
                  type: "doc",
                  id: "api/models/conversationModel/functions/updateTitre",
                  label: "updateTitre"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/conversationModel/index"
          }
        },
        {
          type: "category",
          label: "friendshipModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/listerAbonnements",
                  label: "listerAbonnements"
                },
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/listerAbonnes",
                  label: "listerAbonnes"
                },
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/listerAmis",
                  label: "listerAmis"
                },
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/neplusSuivre",
                  label: "neplusSuivre"
                },
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/sontAmis",
                  label: "sontAmis"
                },
                {
                  type: "doc",
                  id: "api/models/friendshipModel/functions/suivre",
                  label: "suivre"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/friendshipModel/index"
          }
        },
        {
          type: "category",
          label: "hashtagModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/associerHashtagsPubli",
                  label: "associerHashtagsPubli"
                },
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/escapeLike",
                  label: "escapeLike"
                },
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/findOrCreateHashtag",
                  label: "findOrCreateHashtag"
                },
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/getPublicationsByHashtag",
                  label: "getPublicationsByHashtag"
                },
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/getTendances",
                  label: "getTendances"
                },
                {
                  type: "doc",
                  id: "api/models/hashtagModel/functions/searchHashtags",
                  label: "searchHashtags"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/hashtagModel/index"
          }
        },
        {
          type: "category",
          label: "messageModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/createMessage",
                  label: "createMessage"
                },
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/getMessageById",
                  label: "getMessageById"
                },
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/getMessagesByConversation",
                  label: "getMessagesByConversation"
                },
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/markConversationAsRead",
                  label: "markConversationAsRead"
                },
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/softDeleteMessage",
                  label: "softDeleteMessage"
                },
                {
                  type: "doc",
                  id: "api/models/messageModel/functions/updateContenu",
                  label: "updateContenu"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/messageModel/index"
          }
        },
        {
          type: "category",
          label: "messageReactionModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/getReaction",
                  label: "getReaction"
                },
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/getReactionsForConversation",
                  label: "getReactionsForConversation"
                },
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/getReactionsForMessage",
                  label: "getReactionsForMessage"
                },
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/removeAllForMessage",
                  label: "removeAllForMessage"
                },
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/removeReaction",
                  label: "removeReaction"
                },
                {
                  type: "doc",
                  id: "api/models/messageReactionModel/functions/setReaction",
                  label: "setReaction"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/messageReactionModel/index"
          }
        },
        {
          type: "category",
          label: "notificationModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/countUnreadGroups",
                  label: "countUnreadGroups"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/countUnreadMessageConversations",
                  label: "countUnreadMessageConversations"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/createNotification",
                  label: "createNotification"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/exists",
                  label: "exists"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/existsUnread",
                  label: "existsUnread"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/getCommentAuthor",
                  label: "getCommentAuthor"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/getCommentInfo",
                  label: "getCommentInfo"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/getGroupedByUser",
                  label: "getGroupedByUser"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/getMessageAuthorIfVisible",
                  label: "getMessageAuthorIfVisible"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/getPublicationAuthor",
                  label: "getPublicationAuthor"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/isCommentLikedBy",
                  label: "isCommentLikedBy"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/isEnabled",
                  label: "isEnabled"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/isLikedBy",
                  label: "isLikedBy"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/markAllAsRead",
                  label: "markAllAsRead"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/markGroupAsRead",
                  label: "markGroupAsRead"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/setEnabled",
                  label: "setEnabled"
                },
                {
                  type: "doc",
                  id: "api/models/notificationModel/functions/sontBloques",
                  label: "sontBloques"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/notificationModel/index"
          }
        },
        {
          type: "category",
          label: "postModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/postModel/functions/createCollage",
                  label: "createCollage"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/createDuo",
                  label: "createDuo"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/createMediaPost",
                  label: "createMediaPost"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/createPublication",
                  label: "createPublication"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/createRepost",
                  label: "createRepost"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/deletePostByIdAndUser",
                  label: "deletePostByIdAndUser"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/deleteRepost",
                  label: "deleteRepost"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findAllPostsWithMedia",
                  label: "findAllPostsWithMedia"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findAuthor",
                  label: "findAuthor"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findById",
                  label: "findById"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findByUserId",
                  label: "findByUserId"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findPostById",
                  label: "findPostById"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findPostsByUserId",
                  label: "findPostsByUserId"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findRemixChain",
                  label: "findRemixChain"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findRepost",
                  label: "findRepost"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findRepostedPubliIds",
                  label: "findRepostedPubliIds"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/findWithOriginal",
                  label: "findWithOriginal"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/resolveMediaSource",
                  label: "resolveMediaSource"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/supprimerPublication",
                  label: "supprimerPublication"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/trouverAuteurOriginal",
                  label: "trouverAuteurOriginal"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/updateCaption",
                  label: "updateCaption"
                },
                {
                  type: "doc",
                  id: "api/models/postModel/functions/updateCommentsEnabled",
                  label: "updateCommentsEnabled"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/postModel/index"
          }
        },
        {
          type: "category",
          label: "profileModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/createProfile",
                  label: "createProfile"
                },
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/getAvatarMedia",
                  label: "getAvatarMedia"
                },
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/getProfileByPseudo",
                  label: "getProfileByPseudo"
                },
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/getProfileByUserId",
                  label: "getProfileByUserId"
                },
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/setAvatar",
                  label: "setAvatar"
                },
                {
                  type: "doc",
                  id: "api/models/profileModel/functions/updateProfile",
                  label: "updateProfile"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/profileModel/index"
          }
        },
        {
          type: "category",
          label: "reactionModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/reactionModel/functions/getCommentReactions",
                  label: "getCommentReactions"
                },
                {
                  type: "doc",
                  id: "api/models/reactionModel/functions/getPostReactions",
                  label: "getPostReactions"
                },
                {
                  type: "doc",
                  id: "api/models/reactionModel/functions/toggleCommentReaction",
                  label: "toggleCommentReaction"
                },
                {
                  type: "doc",
                  id: "api/models/reactionModel/functions/toggleReaction",
                  label: "toggleReaction"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/reactionModel/index"
          }
        },
        {
          type: "category",
          label: "reportModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/creerSignalement",
                  label: "creerSignalement"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/modifierStatutSignalement",
                  label: "modifierStatutSignalement"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/trouverAuteurContenu",
                  label: "trouverAuteurContenu"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/trouverSignalementExistant",
                  label: "trouverSignalementExistant"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/trouverSignalementParId",
                  label: "trouverSignalementParId"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/trouverSignalements",
                  label: "trouverSignalements"
                },
                {
                  type: "doc",
                  id: "api/models/reportModel/functions/trouverSignalementsParAuteur",
                  label: "trouverSignalementsParAuteur"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/reportModel/index"
          }
        },
        {
          type: "doc",
          id: "api/models/User/index",
          label: "User"
        },
        {
          type: "category",
          label: "userModel",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/models/userModel/functions/createUser",
                  label: "createUser"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/deleteUser",
                  label: "deleteUser"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/findByEmail",
                  label: "findByEmail"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/findById",
                  label: "findById"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/findByPseudo",
                  label: "findByPseudo"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/modifierStatut",
                  label: "modifierStatut"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/obtenirUtilisateurs",
                  label: "obtenirUtilisateurs"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/searchUsers",
                  label: "searchUsers"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/updateEmail",
                  label: "updateEmail"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/updateLastLogin",
                  label: "updateLastLogin"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/updatePassword",
                  label: "updatePassword"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/updatePseudo",
                  label: "updatePseudo"
                },
                {
                  type: "doc",
                  id: "api/models/userModel/functions/updateRole",
                  label: "updateRole"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/models/userModel/index"
          }
        }
      ]
    },
    {
      type: "category",
      label: "routes",
      items: [
        {
          type: "category",
          label: "adminRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/adminRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/adminRoutes/index"
          }
        },
        {
          type: "category",
          label: "authRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/authRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/authRoutes/index"
          }
        },
        {
          type: "category",
          label: "blockRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/blockRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/blockRoutes/index"
          }
        },
        {
          type: "category",
          label: "commentRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/commentRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/commentRoutes/index"
          }
        },
        {
          type: "category",
          label: "conversationRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/conversationRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/conversationRoutes/index"
          }
        },
        {
          type: "category",
          label: "friendshipRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/friendshipRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/friendshipRoutes/index"
          }
        },
        {
          type: "doc",
          id: "api/routes/hashtagRoutes/index",
          label: "hashtagRoutes"
        },
        {
          type: "category",
          label: "messageRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/messageRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/messageRoutes/index"
          }
        },
        {
          type: "category",
          label: "notificationRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/notificationRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/notificationRoutes/index"
          }
        },
        {
          type: "category",
          label: "postRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/postRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/postRoutes/index"
          }
        },
        {
          type: "category",
          label: "profileRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/profileRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/profileRoutes/index"
          }
        },
        {
          type: "category",
          label: "publicationRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/publicationRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/publicationRoutes/index"
          }
        },
        {
          type: "doc",
          id: "api/routes/reactionRoutes/index",
          label: "reactionRoutes"
        },
        {
          type: "category",
          label: "reportRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/reportRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/reportRoutes/index"
          }
        },
        {
          type: "category",
          label: "searchRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/searchRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/searchRoutes/index"
          }
        },
        {
          type: "category",
          label: "userRoutes",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/routes/userRoutes/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/routes/userRoutes/index"
          }
        }
      ]
    },
    {
      type: "doc",
      id: "api/server/index",
      label: "server"
    },
    {
      type: "category",
      label: "services",
      items: [
        {
          type: "doc",
          id: "api/services/adminService/index",
          label: "adminService"
        },
        {
          type: "category",
          label: "authService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/authService/functions/login",
                  label: "login"
                },
                {
                  type: "doc",
                  id: "api/services/authService/functions/register",
                  label: "register"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/authService/index"
          }
        },
        {
          type: "category",
          label: "blockService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/blockService/functions/bloquerUtilisateur",
                  label: "bloquerUtilisateur"
                },
                {
                  type: "doc",
                  id: "api/services/blockService/functions/debloquerUtilisateur",
                  label: "debloquerUtilisateur"
                },
                {
                  type: "doc",
                  id: "api/services/blockService/functions/estBloque",
                  label: "estBloque"
                },
                {
                  type: "doc",
                  id: "api/services/blockService/functions/listerBloques",
                  label: "listerBloques"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/blockService/index"
          }
        },
        {
          type: "doc",
          id: "api/services/commentService/index",
          label: "commentService"
        },
        {
          type: "category",
          label: "conversationService",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/services/conversationService/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/conversationService/index"
          }
        },
        {
          type: "category",
          label: "friendshipService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/listerAbonnements",
                  label: "listerAbonnements"
                },
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/listerAbonnes",
                  label: "listerAbonnes"
                },
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/listerAmis",
                  label: "listerAmis"
                },
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/neplusSuivre",
                  label: "neplusSuivre"
                },
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/sontAmis",
                  label: "sontAmis"
                },
                {
                  type: "doc",
                  id: "api/services/friendshipService/functions/suivre",
                  label: "suivre"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/friendshipService/index"
          }
        },
        {
          type: "category",
          label: "hashtagService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/hashtagService/functions/obtenirPublicationsParHashtag",
                  label: "obtenirPublicationsParHashtag"
                },
                {
                  type: "doc",
                  id: "api/services/hashtagService/functions/obtenirTendances",
                  label: "obtenirTendances"
                },
                {
                  type: "doc",
                  id: "api/services/hashtagService/functions/rechercherTout",
                  label: "rechercherTout"
                },
                {
                  type: "doc",
                  id: "api/services/hashtagService/functions/traiterHashtagsPublication",
                  label: "traiterHashtagsPublication"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/hashtagService/index"
          }
        },
        {
          type: "category",
          label: "mediaEditorService",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/services/mediaEditorService/variables/MAX_EDITED_IMAGE_SIZE",
                  label: "MAX_EDITED_IMAGE_SIZE"
                },
                {
                  type: "doc",
                  id: "api/services/mediaEditorService/variables/MAX_EDITED_VIDEO_SIZE",
                  label: "MAX_EDITED_VIDEO_SIZE"
                }
              ]
            },
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/mediaEditorService/functions/validateEditedImage",
                  label: "validateEditedImage"
                },
                {
                  type: "doc",
                  id: "api/services/mediaEditorService/functions/validateEditedVideo",
                  label: "validateEditedVideo"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/mediaEditorService/index"
          }
        },
        {
          type: "category",
          label: "messageService",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/services/messageService/variables/EMOJIS_AUTORISES",
                  label: "EMOJIS_AUTORISES"
                }
              ]
            },
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/messageService/functions/deleteMessage",
                  label: "deleteMessage"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/editMessage",
                  label: "editMessage"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/getMessages",
                  label: "getMessages"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/markAsRead",
                  label: "markAsRead"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/reagirMessage",
                  label: "reagirMessage"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/retirerReaction",
                  label: "retirerReaction"
                },
                {
                  type: "doc",
                  id: "api/services/messageService/functions/sendMessage",
                  label: "sendMessage"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/messageService/index"
          }
        },
        {
          type: "category",
          label: "notificationService",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/services/notificationService/variables/TYPES_VALIDES",
                  label: "TYPES_VALIDES"
                }
              ]
            },
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/countUnread",
                  label: "countUnread"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/countUnreadMessages",
                  label: "countUnreadMessages"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/creerNotification",
                  label: "creerNotification"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/getMyNotifications",
                  label: "getMyNotifications"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/isEnabled",
                  label: "isEnabled"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/markAllAsRead",
                  label: "markAllAsRead"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/markAsRead",
                  label: "markAsRead"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/notifierCommentaire",
                  label: "notifierCommentaire"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/notifierLike",
                  label: "notifierLike"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/notifierLikeCommentaire",
                  label: "notifierLikeCommentaire"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/notifierReactionMessage",
                  label: "notifierReactionMessage"
                },
                {
                  type: "doc",
                  id: "api/services/notificationService/functions/setEnabled",
                  label: "setEnabled"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/notificationService/index"
          }
        },
        {
          type: "category",
          label: "postService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/postService/functions/createCollage",
                  label: "createCollage"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/createDuo",
                  label: "createDuo"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/createMediaPost",
                  label: "createMediaPost"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/createPublication",
                  label: "createPublication"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/createRepost",
                  label: "createRepost"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/deletePost",
                  label: "deletePost"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/filtrerPublicationsVisibles",
                  label: "filtrerPublicationsVisibles"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getAllPosts",
                  label: "getAllPosts"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getFeedForUser",
                  label: "getFeedForUser"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getPublication",
                  label: "getPublication"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getPublicationForUser",
                  label: "getPublicationForUser"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getRemixChainForUser",
                  label: "getRemixChainForUser"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/getUserPosts",
                  label: "getUserPosts"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/masquerOriginalSiInvisible",
                  label: "masquerOriginalSiInvisible"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/masquerOriginauxInvisibles",
                  label: "masquerOriginauxInvisibles"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/modifierEtatCommentaires",
                  label: "modifierEtatCommentaires"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/modifierLegendePublication",
                  label: "modifierLegendePublication"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/modifierVisibilite",
                  label: "modifierVisibilite"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/obtenirAuteurOriginal",
                  label: "obtenirAuteurOriginal"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/peutVoirPublication",
                  label: "peutVoirPublication"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/sontAmis",
                  label: "sontAmis"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/supprimerPublication",
                  label: "supprimerPublication"
                },
                {
                  type: "doc",
                  id: "api/services/postService/functions/toggleRepost",
                  label: "toggleRepost"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/postService/index"
          }
        },
        {
          type: "category",
          label: "profileService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/profileService/functions/getMyProfile",
                  label: "getMyProfile"
                },
                {
                  type: "doc",
                  id: "api/services/profileService/functions/getPublicProfile",
                  label: "getPublicProfile"
                },
                {
                  type: "doc",
                  id: "api/services/profileService/functions/updateAvatar",
                  label: "updateAvatar"
                },
                {
                  type: "doc",
                  id: "api/services/profileService/functions/updateMyProfile",
                  label: "updateMyProfile"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/profileService/index"
          }
        },
        {
          type: "doc",
          id: "api/services/reactionService/index",
          label: "reactionService"
        },
        {
          type: "category",
          label: "reportService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/reportService/functions/creerSignalement",
                  label: "creerSignalement"
                },
                {
                  type: "doc",
                  id: "api/services/reportService/functions/modifierStatutSignalement",
                  label: "modifierStatutSignalement"
                },
                {
                  type: "doc",
                  id: "api/services/reportService/functions/obtenirMesSignalements",
                  label: "obtenirMesSignalements"
                },
                {
                  type: "doc",
                  id: "api/services/reportService/functions/obtenirSignalement",
                  label: "obtenirSignalement"
                },
                {
                  type: "doc",
                  id: "api/services/reportService/functions/obtenirSignalements",
                  label: "obtenirSignalements"
                },
                {
                  type: "doc",
                  id: "api/services/reportService/functions/obtenirUtilisateurCible",
                  label: "obtenirUtilisateurCible"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/reportService/index"
          }
        },
        {
          type: "category",
          label: "userService",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/services/userService/functions/changeEmail",
                  label: "changeEmail"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/changePassword",
                  label: "changePassword"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/changePseudo",
                  label: "changePseudo"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/modifierStatut",
                  label: "modifierStatut"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/obtenirUtilisateurs",
                  label: "obtenirUtilisateurs"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/removeAccount",
                  label: "removeAccount"
                },
                {
                  type: "doc",
                  id: "api/services/userService/functions/supprimerDefinitivement",
                  label: "supprimerDefinitivement"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/services/userService/index"
          }
        }
      ]
    },
    {
      type: "category",
      label: "utils",
      items: [
        {
          type: "category",
          label: "hashtagUtils",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/hashtagUtils/functions/escapeHtml",
                  label: "escapeHtml"
                },
                {
                  type: "doc",
                  id: "api/utils/hashtagUtils/functions/extractHashtags",
                  label: "extractHashtags"
                },
                {
                  type: "doc",
                  id: "api/utils/hashtagUtils/functions/linkifyHashtags",
                  label: "linkifyHashtags"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/hashtagUtils/index"
          }
        },
        {
          type: "category",
          label: "httpErrors",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/httpErrors/functions/repondreErreur",
                  label: "repondreErreur"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/httpErrors/index"
          }
        },
        {
          type: "category",
          label: "imageUtils",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/imageUtils/functions/isRealJPEG",
                  label: "isRealJPEG"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/imageUtils/index"
          }
        },
        {
          type: "category",
          label: "mediaValidation",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/variables/IMAGE_MAX_SIZE",
                  label: "IMAGE_MAX_SIZE"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/variables/IMAGE_TYPES",
                  label: "IMAGE_TYPES"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/variables/VIDEO_MAX_SIZE",
                  label: "VIDEO_MAX_SIZE"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/variables/VIDEO_TYPES",
                  label: "VIDEO_TYPES"
                }
              ]
            },
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealJPEG",
                  label: "isRealJPEG"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealMP4",
                  label: "isRealMP4"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealOGG",
                  label: "isRealOGG"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealPNG",
                  label: "isRealPNG"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealWebM",
                  label: "isRealWebM"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/isRealWebP",
                  label: "isRealWebP"
                },
                {
                  type: "doc",
                  id: "api/utils/mediaValidation/functions/validateMediaFile",
                  label: "validateMediaFile"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/mediaValidation/index"
          }
        },
        {
          type: "category",
          label: "passwordUtils",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/passwordUtils/functions/comparePassword",
                  label: "comparePassword"
                },
                {
                  type: "doc",
                  id: "api/utils/passwordUtils/functions/hashPassword",
                  label: "hashPassword"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/passwordUtils/index"
          }
        },
        {
          type: "category",
          label: "tokenUtils",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/tokenUtils/functions/createToken",
                  label: "createToken"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/tokenUtils/index"
          }
        },
        {
          type: "category",
          label: "uploadedFiles",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/uploadedFiles/functions/deleteUploadedFile",
                  label: "deleteUploadedFile"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/uploadedFiles/index"
          }
        },
        {
          type: "category",
          label: "validationUtils",
          items: [
            {
              type: "category",
              label: "Functions",
              items: [
                {
                  type: "doc",
                  id: "api/utils/validationUtils/functions/sanitizeText",
                  label: "sanitizeText"
                },
                {
                  type: "doc",
                  id: "api/utils/validationUtils/functions/validateBirthDate",
                  label: "validateBirthDate"
                },
                {
                  type: "doc",
                  id: "api/utils/validationUtils/functions/validateEmail",
                  label: "validateEmail"
                },
                {
                  type: "doc",
                  id: "api/utils/validationUtils/functions/validatePassword",
                  label: "validatePassword"
                },
                {
                  type: "doc",
                  id: "api/utils/validationUtils/functions/validatePseudo",
                  label: "validatePseudo"
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/validationUtils/index"
          }
        },
        {
          type: "category",
          label: "visibilite",
          items: [
            {
              type: "category",
              label: "Variables",
              items: [
                {
                  type: "doc",
                  id: "api/utils/visibilite/variables/export=",
                  label: "export="
                }
              ]
            }
          ],
          link: {
            type: "doc",
            id: "api/utils/visibilite/index"
          }
        }
      ]
    }
  ]
};
module.exports = typedocSidebar.items;